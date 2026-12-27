((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zp(d){var w,v,u,t=B.b("^\\d+",!0,!1).p(d),s=d.split(" ")
if(s.length===2){w=B.ap(s[0],null)
v=D.VS.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.VS.h(0,d)
else{w=t.b[0]
w.toString
u=B.ap(w,null)}return u!=null&&u>=1&&u<=31?u:null},
qQ(d,e,f){var w=B.ak(B.av(d,e+1,0,0,0,0,0))
return B.av(d,e,f>w?w:f,0,0,0,0)},
cRT(d,e){var w=B.av(B.N(d),B.X(d),B.ak(d),0,0,0,0),v=A.qQ(B.N(d),B.X(d),e)
return v.eD(w)?A.qQ(B.N(d),B.X(d)+1,e):v},
e6H(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.awc()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).p(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.av(B.ap(w,null),12,31,0,0,0,0)}v=D.h5.h(0,w[1])
v.toString
w=w[2]
u=B.aV(w==null?"":w,null)
if(u==null)u=v<B.X(e)?B.N(e)+1:B.N(e)
return B.av(u,v+1,0,0,0,0,0)},
a0X(d,e,f){var w,v,u,t,s=B.av(B.N(e),B.X(e),B.ak(e),0,0,0,0)
A.e3z(d,s)
w=new A.ct1(s)
v=new A.cts()
d.bQ(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.ct2(v))
d.bQ(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.ct3(v))
d.bQ(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.ct4(v))
d.bQ(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.ctf(v,w,s))
d.bQ(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cti(s,v))
d.bQ(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.ctj(v,w,s))
d.bQ(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.ctk(v,s))
d.bQ(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.ctl(v))
d.bQ(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.ctm(v))
d.bQ(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.ctn(v))
d.bQ(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cto(v,s))
d.bQ(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.ct5(s,v))
d.bQ(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.ct6(v))
d.bQ(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.ct7(v))
if(!C.c.B(d.a,new A.ct8())){u=new A.ctr(d)
d.bQ(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.ct9(u,v,w,s))
d.bQ(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.awc()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cta(s,w,u,v))}d.bQ(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.ctb(v))
d.bQ(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.ctc(s,v))
u=new A.ctp(w,s,v)
t=$.awc()
d.bQ(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.ctd(u))
d.bQ(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cte(u))
d.bQ(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.ctg(u))
d.bQ(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cth(s,v,w))},
e3z(d,e){var w,v=new A.co8(e),u=new A.coi(e),t=new A.coo(e)
d.bQ(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cmu())
w=new A.co_(v,e)
d.bQ(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cmv(w))
d.bQ(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cmw(w))
d.bQ(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cmH(w))
d.bQ(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.cmS(w))
d.bQ(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cn2(w))
w=$.awc()
d.bQ(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.cnd(v,t))
d.bQ(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.cno(v,t))
d.bQ(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.cnz(v,u))
d.bQ(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cnK(v,u))
d.bQ(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cnU(v,new A.coh()))
D.dDd.aL(0,new A.cmx(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bQ(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cmy(e))
d.bQ(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cmz())
v=new A.cnV()
d.bQ(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cmA(e,v))
d.bQ(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.cmB(v))
d.bQ(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.cmC(e,v))},
ct1:function ct1(d){this.a=d},
cts:function cts(){},
ctt:function ctt(){},
ct2:function ct2(d){this.a=d},
ct3:function ct3(d){this.a=d},
ct4:function ct4(d){this.a=d},
ctf:function ctf(d,e,f){this.a=d
this.b=e
this.c=f},
cti:function cti(d,e){this.a=d
this.b=e},
ctj:function ctj(d,e,f){this.a=d
this.b=e
this.c=f},
ctk:function ctk(d,e){this.a=d
this.b=e},
ctl:function ctl(d){this.a=d},
ctm:function ctm(d){this.a=d},
ctn:function ctn(d){this.a=d},
cto:function cto(d,e){this.a=d
this.b=e},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct6:function ct6(d){this.a=d},
ct7:function ct7(d){this.a=d},
ct8:function ct8(){},
ctr:function ctr(d){this.a=d},
ct9:function ct9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cta:function cta(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctb:function ctb(d){this.a=d},
ctc:function ctc(d,e){this.a=d
this.b=e},
ctp:function ctp(d,e,f){this.a=d
this.b=e
this.c=f},
ctq:function ctq(d){this.a=d},
ctd:function ctd(d){this.a=d},
cte:function cte(d){this.a=d},
ctg:function ctg(d){this.a=d},
cth:function cth(d,e,f){this.a=d
this.b=e
this.c=f},
co8:function co8(d){this.a=d},
cod:function cod(){},
coi:function coi(d){this.a=d},
coo:function coo(d){this.a=d},
cmu:function cmu(){},
cmh:function cmh(){},
co_:function co_(d,e){this.a=d
this.b=e},
cmv:function cmv(d){this.a=d},
cmw:function cmw(d){this.a=d},
cmH:function cmH(d){this.a=d},
cmS:function cmS(d){this.a=d},
cn2:function cn2(d){this.a=d},
cnd:function cnd(d,e){this.a=d
this.b=e},
cno:function cno(d,e){this.a=d
this.b=e},
cnz:function cnz(d,e){this.a=d
this.b=e},
cnK:function cnK(d,e){this.a=d
this.b=e},
coh:function coh(){},
cnU:function cnU(d,e){this.a=d
this.b=e},
cmx:function cmx(d,e,f){this.a=d
this.b=e
this.c=f},
cmg:function cmg(d,e){this.a=d
this.b=e},
cmy:function cmy(d){this.a=d},
cmz:function cmz(){},
cmf:function cmf(){},
cnV:function cnV(){},
cmA:function cmA(d,e){this.a=d
this.b=e},
cmB:function cmB(d){this.a=d},
cmC:function cmC(d,e){this.a=d
this.b=e},
d5w(d){return new B.i9(A.e1l(d),x.D)},
e1l(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$d5w(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.b.bM(w,"'s")?3:4
break
case 3:v=5
return e.b=C.b.N(w,0,w.length-2),1
case 5:case 4:v=C.b.bM(w,"s'")?6:7
break
case 6:v=8
return e.b=C.b.N(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.b.bM(w,"s")&&!C.b.bM(w,"ss")?9:11
break
case 9:v=12
return e.b=C.b.N(w,0,s-1),1
case 12:v=C.b.bM(w,"es")?13:14
break
case 13:v=15
return e.b=C.b.N(w,0,s-2),1
case 15:case 14:v=C.b.bM(w,"ies")?16:17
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
L2(d){var w,v,u
for(w=new B.ma(A.d5w(d).a());w.k();){v=w.b
u=$.Er().h(0,v)
if(u!=null)return u}return null},
dF(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.ai){++w
continue}u=Math.min($.dMM(),v-w)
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
if(C.c.B(m,new A.ctv()))break A
l=B.y(m).i("at<1,i>")
k=new B.at(m,new A.ctw(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.Y))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.c.gE(m)
i=i.a===D.ai&&$.iM().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.c.gE(m)
i=$.Er().h(0,"birthday card")
i.toString
n=new A.pU(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.c.gE(m)
i=$.Er().h(0,"superdrug")
i.toString
n=new A.pU(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.L2(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.L2(k)
if(f==null)break A
e=new B.at(m,new A.ctx(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.pU(w,u,k,B.fO(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.e2E(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
e2E(d,e){var w,v
if(d.a===D.ai&&$.iM().j(0,d.c))return null
w=d.c
v=$.e2M.cH(w,new A.chx(w))
return v==null?null:new A.pU(e,1,w,d.b,v)},
d6d(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.d6d(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.b.a5(d,v)===C.b.a5(e,v):C.b.a5(d,v)===C.b.a5(e,w)},
o6(d,e,f){return new A.Do(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cZj(d){var w=B.C(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.b.W(B.C(w,v," "))},
dQD(d){var w=d.length
return w>3&&C.b.bM(d,"s")&&!C.b.bM(d,"ss")?C.b.N(d,0,w-1):d},
x0(d){var w=C.b.c5(A.cZj(d),B.b("\\s+",!0,!1))
return new B.at(w,A.d7v(),B.y(w).i("at<1,i>")).aa(0," ")},
FD(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.y(d).i("n<1>")
v=w.i("u.E")
u=B.w(new B.n(d,new A.aEE(),w),v)
t=B.w(new B.n(d,new A.aEF(),w),v)
w=new A.aEH()
v=new A.aEI()
if(t.length!==0){s=C.c.gE(t)
if(u.length===0)return s
r=A.cZk(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.c.gE(w)===B.a0(r.e.a)&&D.ez3.j(0,C.c.gE(w))||D.eyl.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.cZk(u)
if(v.$1(r))v=C.c.B(u,w)||C.c.B(e,new A.aEG())
else v=!1
if(v){w=B.a0(new B.n(u,w,B.y(u).i("n<1>")))
return w==null?r:w}return r},
cZk(d){var w=B.y(d).i("n<1>"),v=new B.n(d,new A.aEA(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a0(new B.n(d,new A.aEB(),w))
return w==null?C.c.gE(d):w},
pU:function pU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ctv:function ctv(){},
ctw:function ctw(){},
ctx:function ctx(){},
chx:function chx(d){this.a=d},
Do:function Do(d,e,f){this.a=d
this.b=e
this.c=f},
aEy:function aEy(d){this.a=d
this.b=$},
aEz:function aEz(){},
aEJ:function aEJ(d){this.a=d},
aEK:function aEK(d){this.a=d},
aEL:function aEL(d){this.a=d},
aEC:function aEC(d,e){this.a=d
this.b=e},
aED:function aED(d){this.a=d},
aEE:function aEE(){},
aEF:function aEF(){},
aEH:function aEH(){},
aEI:function aEI(){},
aEG:function aEG(){},
aEA:function aEA(){},
aEB:function aEB(){},
e46(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.ap(p,null)
p=d.h(0,3)
p.toString
v=B.ap(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.d7t&&v<=12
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
return"on "+C.c8[s-1]+" "+r+p+q},
d7u(d){var w,v,u,t=null,s=B.ao(B.ao(d,$.dJA(),A.e6I(),t),$.dL9(),new A.ctz(),t),r=$.dAT(),q=B.ao(B.ao(B.ao(B.C(s,r,"a hundred"),$.dDL(),new A.ctA(),t),$.dGh(),new A.ctB(),t),$.dGN(),new A.ctC(),t)
for(s=$.dA8(),r=s.length,w=0;w<s.length;s.length===r||(0,B.q)(s),++w){v=s[w]
q=B.C(q,v.a,v.b)}for(s=$.dI8(),r=s.length,w=0;w<s.length;s.length===r||(0,B.q)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ao(q,u.a,new A.ctD(v),t)}return q},
ctz:function ctz(){},
ctA:function ctA(){},
ctB:function ctB(){},
ctC:function ctC(){},
ctD:function ctD(d){this.a=d},
cNj(d){var w=J.LB(d)
C.c.cC(w,new A.aEN())
return new B.at(w,B.auU(),B.y(w).i("at<1,i>")).aa(0,"|")},
x1(d){return B.b(d,!1,!1)},
cNk(d){var w=B.b("\\s+",!0,!1),v=B.C(d.toLowerCase(),w," ")
w=D.yQ.h(0,v)
return w==null?$.avz().h(0,v):w},
cZn(d){var w,v,u
if(d==null)return null
w=C.b.c5(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.q2.h(0,C.c.gE(w))
v.toString
if(w.length<2)return v
u=D.q2.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
cZl(d){var w=B.d7(C.b.F(B.C(d,",","")," ","."))
return C.h.a7((w==null?0:w)*100)},
dQF(d){var w,v,u,t=$.d9Q().p(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.L9(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cNk(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.XL(u.b.test(w),v)},
cZm(d,e){var w=C.e.S(d,100)===0&&!E.cRN(E.Ed(e).a)?0:2
return C.h.ap(d/100,w)+" dollars"},
cZo(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ao(d,$.d9W(),new A.aEU(),t)
s.a=q
q=B.ao(q,$.d9R(),new A.aEV(),t)
s.a=q
w=new A.aF0(r)
q=B.ao(B.ao(q,$.cT6(),new A.aEW(w),t),$.d9P(),new A.aEX(w),t)
s.a=q
q=B.ao(q,$.cT7(),new A.aEY(s,r),t)
s.a=q
q=B.ao(q,$.d9S(),new A.aEZ(r),t)
s.a=q
v=$.d9T().p(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.L9(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cNk(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.c.aM(r,new A.aF_()))return t
return new A.aEM(s.a,r)},
dQE(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bk(w,0,v),t=J.a_(u.a),u=u.b,s=new B.bW(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a2(B.aX())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bk(d,0,v),t=J.a_(v.a),v=v.b,s=new B.bW(t,v),r=J.al(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a2(B.aX())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bH(e.b,new A.aEP())
m=B.w(w,w.$ti.i("u.E"))
if(C.c.cv(m,0,new A.aEQ(),x.S)===C.c.gT(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.q)(m),++l)m[l].ch=C.c.gT(u).a},
dQG(d,e){var w=A.cZo(e),v=w==null,u=v?null:w.a,t=d.aT(C.j,u==null?e:u,null).a
if(!v)w.Gu(C.j,t)
return t},
aEM:function aEM(d,e){this.a=d
this.b=e},
aEN:function aEN(){},
aEU:function aEU(){},
aEV:function aEV(){},
aF0:function aF0(d){this.a=d},
aEW:function aEW(d){this.a=d},
aEX:function aEX(d){this.a=d},
aEY:function aEY(d,e){this.a=d
this.b=e},
aEZ:function aEZ(d){this.a=d},
aF_:function aF_(){},
aER:function aER(d){this.a=d},
aES:function aES(d){this.a=d},
aET:function aET(){},
aEO:function aEO(d){this.a=d},
aEP:function aEP(){},
aEQ:function aEQ(){},
za(d,e,f,g){return new A.apg(d,e,f,g,B.c([],x.R),B.I(x.a))},
zb(d){return B.b(d,!1,!1)},
dZc(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.Y||u===D.bS||v.c==="and")return!1
if(u===D.ai){v=$.iM().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cQo(d){return C.b.W(new B.at(B.c(d.b.split(" "),x.s),new A.c_7(),x.C).aa(0," "))},
KO(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.I(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.iM().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
dY0(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bQ(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bDy())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).p(c5.gbZ())
if(w!=null){v=B.aA(J.bH(c4.b,new A.bDz(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bH(u,new A.bDA())
s=B.w(t,t.$ti.i("u.E"))
if(s.length===0)return!1
A.dY2(c4,c5,s)
t=c5.gbZ()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.b.W(C.b.F(B.C(t,r,""),$.cVx(),""))
t=c5.a
r=B.y(t).i("n<1>")
p=B.w(new B.n(t,new A.bDL(),r),r.i("u.E"))
t=B.y(s).i("n<1>")
o=B.aA(new B.n(s,new A.bDT(),t))
if(o==null)o=C.c.gG(s)
r=c5.a
n=new A.yO(c4,u,r,"!!",!1)
m=new A.bE0(n)
l=new A.bE_(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.c.gG(r).a===D.ai){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.q)(j),++h){g=j[h]
if(g.a===D.ai)r.push(g)}f=c4.a.oU(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dF(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.y(u))
e.pop()
C.c.cY(e,new A.bDU())
c4.a7e(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.f8(p[p.length-2],n.ma(o))
a0=c4.f8(C.c.gG(p),n.ma(o))
if(d+a0===Math.abs(o.a)){v=o.aS()
v.db=null
v.bo(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bDV(d))}}if(A.dY_(c4,c5.gbZ(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.dY1(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.c.gT(p)
a2=new A.bE1(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bDW(a2))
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
return l.$2(B.c([o],x.R),new A.bDX(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.f8(a1,D.cg)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bDY(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.f8(a1,D.cg)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bDZ(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).p(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.c.kH(c5.a,new A.bDB())
a7=n.XM("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.q)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.b.a5(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.c.C(c4.f,u)
return!0}}a8=c4.f8(a1,D.cg)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bDC(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.f8(a1,D.cg)
return l.$2(B.c([o],x.R),new A.bDD(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bDE(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bDF(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.f8(a1,D.cg)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bDG(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).p(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.ap(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bDH(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).p(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.ap(t,c3)
u=m.$1(C.b.N(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bDI(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).p(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.ap(u,c3)
return l.$2(B.c([o],x.R),new A.bDJ(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bDK(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bDM(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).p(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bE2().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.f8(a1,D.cg)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bDN(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rv(q)
r=r==null?c3:r.b
if(t.p(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.KO(t)
r=B.c([a1,D.ak6,D.ak3],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.q)(j),++h){g=j[h]
b5=!1
if(g.a===D.ai){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.yO(c4,u,r,"",!1).XM(new A.pS(r).gbZ(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.c.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aA(new B.n(s,new A.bDO(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bDP(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aA(new B.n(s,new A.bDQ(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bDR(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.q)(p),++h){a1=p[h]
c0=C.c.bK(c5.a,a1)
t=new A.pS(C.c.aZ(c5.a,b9,c0)).gbZ()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.C(t,j,"")
j=$.cVx()
c1=C.b.W(B.fO(t,j,"",0))
c2=new A.yO(c4,u,c5.a,"!!",!1).rv(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.q(0,C.c.gT(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b5<1>")
u=B.w(new B.b5(b8,u),u.i("u.E"))
return l.$2(u,new A.bDS(c4,b8,n))}return!1},
dY2(d,e,f){var w,v,u,t,s,r,q,p=new A.bEu(f)
e.bQ(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bEm(d,p))
e.bQ(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bEn(d,p))
w=B.y(f).i("n<1>")
v=B.w(new B.n(f,new A.bEo(),w),w.i("u.E"))
w=!1
if(v.length===1)if(C.c.gT(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gbZ()
w=w.b.test(u)}if(w){t=C.c.du(e.a,new A.bEp())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.Y)++t
w=B.c([D.ak5],x.U)
C.c.C(w,C.c.dA(e.a,t))
w.push(D.ES)
for(u=C.c.gT(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oz(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bQ(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bEq(f))
e.bQ(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bEr())
e.bQ(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bEs(f))
e.bQ(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bEt())},
dY_(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bDx(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.p(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bDg())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).p(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bDh())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).p(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bDi())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).p(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.p(B.C(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).p(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bDp(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aA(J.bH(a5.b,new A.bDq(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bDr(a5,a8,b0))}if(a4!==1)return!1
n=C.c.gT(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).p(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bDs(a5,n,b0))}a4=$.dt8()
if(a4.b.test(a7)&&a5.f8(n,D.cg)<Math.abs(a9.a))return!0
a4=J.bH(a5.b,new A.bDt())
l=B.w(a4,a4.$ti.i("u.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.c.cv(l,0,new A.bDu(),x.S)===a5.f8(n,D.cg)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.f8(n,b0.ma(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.f8(n,b0.ma(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bDv(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bDw(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.f8(n,D.cg)
if(i&&C.c.B(l,new A.bDj(k)))return!1
return b1.$2(l,new A.bDk(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bDl(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).p(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bDm(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).p(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.f8(n,b0.ma(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bDn(k,f))}k=a5.f8(n,D.cg)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).p(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).p(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a0(new B.hS(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bDo(a7,k,e))},
dY1(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).p(a2)
if(a0==null)w=null
else{v=a1.a.giV()
u=a0.b[1]
u.toString
w=v.nh(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bE3(),B.y(a4).i("n<1>")),new A.bE4(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).p(a2)!=null){t=C.c.hL(a3.a,new A.bE5())
v=B.c([],x.U)
for(u=a3.a,u=B.bh(u,t+1,null,B.y(u).c),s=u.$ti,u=new B.b2(u,u.gt(0),s.i("b2<aL.E>")),s=s.i("aL.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.ai)v.push(r)}q=a1.a.oU(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aS()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fu(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rv(a2)
o=v==null?null:B.aA(v.a)
v=B.w(a3.a,x.F)
n=new A.pS(v)
v=a1.d
A.a0X(n,v,!1)
u=n.a
m=B.a0(new B.n(u,new A.bE9(),B.y(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aS()
u.db=null
u.oz(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bEa())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bEb(),B.y(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bEc())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).p(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rv(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bEd())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).p(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rv(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bEe())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.c.gG(a4).z==null)return a7.$2(B.c([C.c.gG(a4)],x.R),new A.bEf(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).p(a2)
if(g!=null&&C.c.aM(a4,new A.bEg())){f=C.c.cv(a4,0,new A.bE6(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bE7(a4,f,C.b.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.c.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bE8(e,Math.abs(u),Math.abs(v)))}return!1},
dY3(d,e){var w,v,u=new A.bEM(),t=new A.bEN(d,e)
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bEA())
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bEB())
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bEC(u,t))
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bEE(t,u))
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bEF(t,d,u))
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bEG(u,t))
e.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bEH(u,d))
e.bQ(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bEI(u,t))
w=e.a
if(new B.n(w,new A.bEJ(),B.y(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gbZ()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bQ(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bEK(w))
w=w.a
if(w!=null){e.bQ(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bEL(t,d,w,u))
e.bQ(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bED())}}},
dQP(d,e){var w=x.N,v=x.v
return new A.FJ(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
l0(d){return d.length===0?d:d[0].toUpperCase()+C.b.a5(d,1)},
dQR(d){var w,v,u,t,s,r=A.de(d)
A.a0X(r,new B.ac(Date.now(),0,!1),!1)
w=A.FD(A.dF(r.a),r.a)
if(w!=null)return B.c([C.b.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.ut(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.q)(u),++s)v.push(u[s].c)
return B.bh(v,0,B.d2(3,"count",x.S),x.N).dH(0)},
dQS(d){var w=A.de(d).a,v=A.FD(A.dF(w),w),u=v==null?null:B.a0(v.e.a)
return u==null?"":$.zK().h(0,u).a},
cNn(d,e){if(e!=null&&A.x0(e.b)===A.x0(d.c))return""
return A.l0(B.C(d.d,"_"," "))},
ut(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.q)(d),++v){u=d[v]
if(u.a===D.ai){t=u.c
s=$.iM().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
dQQ(d){var w=B.y(d).i("n<1>")
w=B.I5(new B.n(d,new A.aFA(),w),3,w.i("u.E"))
w=B.im(w,new A.aFB(),B.F(w).i("u.E"),x.N).aa(0," ")
return A.l0(B.C(w,"_"," "))},
apg:function apg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c0p:function c0p(d){this.a=d},
c0n:function c0n(d){this.a=d},
c0o:function c0o(){},
c0q:function c0q(){},
c0j:function c0j(d){this.a=d},
c0k:function c0k(){},
c0i:function c0i(d,e){this.a=d
this.b=e},
c0g:function c0g(){},
c0l:function c0l(){},
c0m:function c0m(d){this.a=d},
c0h:function c0h(d){this.a=d},
c1b:function c1b(d){this.a=d},
c1c:function c1c(){},
c10:function c10(d){this.a=d},
c11:function c11(){},
c15:function c15(){},
c17:function c17(){},
c18:function c18(){},
c_5:function c_5(){},
c_6:function c_6(){},
c1e:function c1e(){},
c1f:function c1f(){},
c1g:function c1g(){},
c1h:function c1h(){},
c1i:function c1i(d){this.a=d},
bYX:function bYX(){},
bYY:function bYY(){},
c_f:function c_f(){},
c_g:function c_g(){},
c_d:function c_d(){},
c_h:function c_h(){},
c_j:function c_j(d){this.a=d},
c_k:function c_k(){},
c_l:function c_l(){},
c_m:function c_m(d){this.a=d},
c_8:function c_8(){},
c_9:function c_9(){},
c_a:function c_a(){},
c_b:function c_b(){},
c_c:function c_c(){},
c_N:function c_N(d,e,f){this.a=d
this.b=e
this.c=f},
c_L:function c_L(d){this.a=d},
c0b:function c0b(d){this.a=d},
c09:function c09(){},
c0a:function c0a(){},
c0c:function c0c(){},
c0d:function c0d(d){this.a=d},
c08:function c08(){},
c0e:function c0e(){},
c0f:function c0f(){},
c_y:function c_y(){},
c_z:function c_z(){},
c_r:function c_r(){},
c_s:function c_s(){},
c_A:function c_A(){},
c_H:function c_H(){},
c_J:function c_J(){},
c_u:function c_u(){},
c_w:function c_w(d,e,f){this.a=d
this.b=e
this.c=f},
c_x:function c_x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c_B:function c_B(d){this.a=d},
c_C:function c_C(){},
c_D:function c_D(){},
bZY:function bZY(){},
bZZ:function bZZ(){},
bZX:function bZX(){},
c__:function c__(){},
bZW:function bZW(){},
c_0:function c_0(){},
bZV:function bZV(){},
bZe:function bZe(d){this.a=d},
bZf:function bZf(){},
bZg:function bZg(d){this.a=d},
bZr:function bZr(){},
bZs:function bZs(){},
bZt:function bZt(){},
bZu:function bZu(){},
bZw:function bZw(d){this.a=d},
bZd:function bZd(){},
bZv:function bZv(){},
bZx:function bZx(){},
c_Y:function c_Y(){},
c_Z:function c_Z(){},
c0_:function c0_(){},
c00:function c00(){},
bZ0:function bZ0(d){this.a=d},
bZ1:function bZ1(){},
bZ2:function bZ2(){},
bZ4:function bZ4(){},
bZ5:function bZ5(d){this.a=d},
c_7:function c_7(){},
c0D:function c0D(){},
c0E:function c0E(){},
c0F:function c0F(){},
c0s:function c0s(d){this.a=d},
c0t:function c0t(d){this.a=d},
c0u:function c0u(){},
c0B:function c0B(){},
c0C:function c0C(){},
c0v:function c0v(){},
c0w:function c0w(){},
c0x:function c0x(){},
c0y:function c0y(){},
c0z:function c0z(){},
c0A:function c0A(){},
c0r:function c0r(d){this.a=d},
bZc:function bZc(d){this.a=d},
bZG:function bZG(){},
bZH:function bZH(){},
bZI:function bZI(){},
bZN:function bZN(){},
bZO:function bZO(){},
bZP:function bZP(){},
bZQ:function bZQ(d){this.a=d},
bZR:function bZR(){},
c0J:function c0J(){},
c0K:function c0K(){},
c_W:function c_W(){},
c0W:function c0W(d){this.a=d},
c0X:function c0X(d,e,f){this.a=d
this.b=e
this.c=f},
c0Z:function c0Z(d){this.a=d},
c0L:function c0L(){},
c0M:function c0M(d){this.a=d},
c0N:function c0N(d){this.a=d},
c0O:function c0O(d){this.a=d},
c0P:function c0P(d){this.a=d},
kk:function kk(d,e){this.a=d
this.b=e},
yO:function yO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bBM:function bBM(){},
bB9:function bB9(){},
bBa:function bBa(d){this.a=d},
bBb:function bBb(){},
bBc:function bBc(){},
bBd:function bBd(d){this.a=d},
bBe:function bBe(){},
bBq:function bBq(){},
bBr:function bBr(){},
bBs:function bBs(){},
bBD:function bBD(){},
bBE:function bBE(){},
bBF:function bBF(){},
bBG:function bBG(){},
bBH:function bBH(d){this.a=d},
bBI:function bBI(d){this.a=d},
bBJ:function bBJ(d){this.a=d},
bBK:function bBK(){},
bBt:function bBt(){},
bB8:function bB8(){},
bAN:function bAN(){},
bAO:function bAO(){},
bAP:function bAP(){},
bAZ:function bAZ(){},
bB_:function bB_(){},
bB0:function bB0(){},
bB1:function bB1(){},
bB2:function bB2(){},
bB3:function bB3(){},
bB4:function bB4(){},
bBm:function bBm(){},
bBn:function bBn(){},
bDy:function bDy(){},
bDz:function bDz(d){this.a=d},
bDA:function bDA(){},
bDL:function bDL(){},
bDT:function bDT(){},
bE0:function bE0(d){this.a=d},
bE2:function bE2(){},
bE_:function bE_(d,e){this.a=d
this.b=e},
bDU:function bDU(){},
bDV:function bDV(d){this.a=d},
bE1:function bE1(d,e,f){this.a=d
this.b=e
this.c=f},
bDW:function bDW(d){this.a=d},
bDX:function bDX(d,e,f){this.a=d
this.b=e
this.c=f},
bDY:function bDY(d){this.a=d},
bDZ:function bDZ(d){this.a=d},
bDB:function bDB(){},
bDC:function bDC(d){this.a=d},
bDD:function bDD(d){this.a=d},
bDE:function bDE(d){this.a=d},
bDF:function bDF(d){this.a=d},
bDG:function bDG(d,e){this.a=d
this.b=e},
bDH:function bDH(d,e,f){this.a=d
this.b=e
this.c=f},
bDI:function bDI(d){this.a=d},
bDJ:function bDJ(d){this.a=d},
bDK:function bDK(d){this.a=d},
bDM:function bDM(d){this.a=d},
bDN:function bDN(d){this.a=d},
bDO:function bDO(d,e,f){this.a=d
this.b=e
this.c=f},
bDP:function bDP(d,e,f){this.a=d
this.b=e
this.c=f},
bDQ:function bDQ(d){this.a=d},
bDR:function bDR(d){this.a=d},
bDS:function bDS(d,e,f){this.a=d
this.b=e
this.c=f},
bEu:function bEu(d){this.a=d},
bEm:function bEm(d,e){this.a=d
this.b=e},
bEk:function bEk(){},
bEl:function bEl(d,e){this.a=d
this.b=e},
bEn:function bEn(d,e){this.a=d
this.b=e},
bEj:function bEj(d){this.a=d},
bEo:function bEo(){},
bEp:function bEp(){},
bEq:function bEq(d){this.a=d},
bEr:function bEr(){},
bEs:function bEs(d){this.a=d},
bEi:function bEi(d){this.a=d},
bEt:function bEt(){},
bEh:function bEh(){},
bDx:function bDx(d){this.a=d},
bDg:function bDg(){},
bDh:function bDh(){},
bDi:function bDi(){},
bDp:function bDp(d,e,f){this.a=d
this.b=e
this.c=f},
bDq:function bDq(d,e,f){this.a=d
this.b=e
this.c=f},
bDr:function bDr(d,e,f){this.a=d
this.b=e
this.c=f},
bDs:function bDs(d,e,f){this.a=d
this.b=e
this.c=f},
bDt:function bDt(){},
bDu:function bDu(){},
bDv:function bDv(d){this.a=d},
bDw:function bDw(d){this.a=d},
bDj:function bDj(d){this.a=d},
bDk:function bDk(d,e){this.a=d
this.b=e},
bDl:function bDl(d){this.a=d},
bDm:function bDm(d){this.a=d},
bDn:function bDn(d,e){this.a=d
this.b=e},
bDo:function bDo(d,e,f){this.a=d
this.b=e
this.c=f},
bE3:function bE3(){},
bE4:function bE4(d){this.a=d},
bE5:function bE5(){},
bE9:function bE9(){},
bEa:function bEa(){},
bEb:function bEb(){},
bEc:function bEc(){},
bEd:function bEd(){},
bEe:function bEe(){},
bEf:function bEf(d){this.a=d},
bEg:function bEg(){},
bE6:function bE6(){},
bE7:function bE7(d,e,f){this.a=d
this.b=e
this.c=f},
bE8:function bE8(d,e,f){this.a=d
this.b=e
this.c=f},
bEM:function bEM(){},
bEN:function bEN(d,e){this.a=d
this.b=e},
bEO:function bEO(){},
bEA:function bEA(){},
bEB:function bEB(){},
bEC:function bEC(d,e){this.a=d
this.b=e},
bEE:function bEE(d,e){this.a=d
this.b=e},
bEF:function bEF(d,e,f){this.a=d
this.b=e
this.c=f},
bEz:function bEz(){},
bEG:function bEG(d,e){this.a=d
this.b=e},
bEy:function bEy(){},
bEH:function bEH(d,e){this.a=d
this.b=e},
bEx:function bEx(){},
bEI:function bEI(d,e){this.a=d
this.b=e},
bEw:function bEw(){},
bEJ:function bEJ(){},
bEK:function bEK(d){this.a=d},
bEv:function bEv(){},
bEL:function bEL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bED:function bED(){},
FJ:function FJ(d,e,f,g,h,i,j){var _=this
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
aFL:function aFL(){},
aFM:function aFM(){},
aFS:function aFS(){},
aFF:function aFF(d){this.a=d},
aFG:function aFG(d,e){this.a=d
this.b=e},
aFD:function aFD(d){this.a=d},
aFC:function aFC(d){this.a=d},
aFE:function aFE(){},
aFN:function aFN(){},
aFO:function aFO(){},
aFH:function aFH(){},
aFT:function aFT(){},
aFU:function aFU(){},
aFQ:function aFQ(d){this.a=d},
aFR:function aFR(d,e){this.a=d
this.b=e},
aFP:function aFP(){},
aFI:function aFI(){},
aFJ:function aFJ(){},
aFK:function aFK(d){this.a=d},
aFA:function aFA(){},
aFB:function aFB(){},
dYp(d){var w,v=null,u=$.dtk().b5(0,d),t=B.w(u,B.F(u).i("u.E"))
if(t.length===1){u=$.dtj()
u=u.b.test(d)}else u=!1
if(u)return C.c.gT(t).b[0]
if(t.length===1){u=$.dti()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dth().p(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.Er().ac(w))return v
u=$.dtl()
if(!u.b.test(d)&&A.dF(A.de(d).a).length!==0)return v
return A.d3z(C.b.dg(d,C.c.gT(t).b.index,C.c.gT(t).gbp()," "))?C.c.gT(t).b[0]:v},
d3z(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b5(0,d),w=new B.dC(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.C(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eAb.j(0,r[1])?1:0
r=B.bh(r,s,null,x.N)
w=$.dtm()
return r.aM(0,w.gba(w))},
dYD(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.b.c5(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b5(0,t)
t=new B.dC(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.c.aa(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.c.aM(w,A.e6J())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bk(w,0,x.N),u=J.a_(p.a),p=p.b,t=new B.bW(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a2(B.aX())
q.push(r.b+" "+v[r.a])}return C.c.aa(q,", ")},
d3J(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.VP.h(0,C.b.N(u,0,2))
if(t==null){w=D.VP.h(0,u[0])
w.toString
t=w}v=D.dAQ.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
dYE(d,e){var w,v=$.duQ().p(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.exN.j(0,w)&&J.a1P(d,new A.bTm(w))},
d3H(d,e){return C.c.B(d.a,new A.bT4(e))},
d3I(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bC(v)
break A}return w},
bC(d){var w=B.b("[^\\d.]",!1,!1)
w=B.d7(B.C(d,w,""))
return w==null?0:w},
dYG(d,e){var w=new A.bUg(),v=new A.bUf(w),u=d+" "+e,t=$.cVL(),s=!1
if(t.b.test(u)){t=$.lt()
if(!t.b.test(u)){t=$.dv4()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lt()
return t.b.test(u)&&J.p(v.$1(d),w.$1(d))&&J.p(v.$1(e),w.$1(e))&&A.dYH(d,e,u,w,v)},
dYH(d,e,f,g,h){var w=$.dwv()
if(w.b.test(d)){w=$.dwQ()
w=!w.b.test(e)}else w=!1
$.w2=w
try{w=J.p(h.$1(f),g.$1(f))
return!w}finally{$.w2=!1}},
dYF(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bUe(),j=$.duf().p(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dud().p(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.b.a5(d,C.b.bK(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iu(v)}v=u[4]
v.toString
v=A.bC(v)
return k.$2(w,v*(r?q:1))}p=$.duD().p(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bC(v)/2)}o=$.dvc().p(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b5(0,B.C(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bC(v)*(q+1))}n=$.dwf().p(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bC(v))}m=$.dtT().p(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bC(v))}l=$.duj().p(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bC(v)
k=k[2]
k.toString
k=v<A.bC(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
d3L(d,e){var w,v,u,t,s=B.aA(d),r=s==null||!s.e?null:$.dw4().p(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ap(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.b.dg(e,0,r.gbp(),B.e(v[1])+B.e(v[2])+".00"):e},
Dy(d){var w,v,u,t,s,r
d=C.b.v(C.b.v(C.b.v(d,$.dtH(),new A.bTn()),$.dtw(),new A.bTo()),$.dup(),new A.bTp())
w=$.w2?null:A.DL(d)
v=A.d3K(w==null?d:w)
if(v!==d)return v
u=$.cT8().p(d)
t=u==null?null:u.b[0]
if(t==null)return v
s=C.b.a5(d,t.length)
r=A.d3K(s)
return r===s?v:t+r},
d3K(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.b.aqN(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(A.d7u(d),$.dtZ(),new A.bTq()),$.dtW(),""),$.dtI(),""),$.dtE(),new A.bTr()),$.dv3(),""),$.dwM(),new A.bTs()),$.dwP(),new A.bTD()),$.duB(),new A.bTO()),$.dve(),new A.bTZ()),$.dw2(),new A.bU9()),$.dwH(),new A.bUa()),$.dw5(),new A.bUb()),$.dtM(),new A.bUc()),$.duu(),new A.bUd()),$.dwK(),new A.bTt()),$.duh(),new A.bTu()),$.duX(),""),$.dtJ(),new A.bTv()),$.dwA(),new A.bTw()),$.dwO(),new A.bTx()),$.duK(),""),$.dwL(),""),$.dus(),new A.bTy()),$.duN(),""),$.dvZ(),new A.bTz()),$.dwW(),new A.bTA()),$.dv6(),"create it"),$.du3(),new A.bTB()),$.dwn(),new A.bTC()),$.dvv(),new A.bTE()),$.dwN(),new A.bTF())),j=$.dtV().p(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.C("make those "+w+" into one","  "," ")}k=C.b.v(k,$.duw(),new A.bTG())
v=$.dx9().p(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dF(A.de(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.d3I(u)
t=w[3]
t.toString
s=u-A.bC(t)
if(s>0)k=B.e(w[1])+" "+C.h.ap(s,2)}r=$.dwx().p(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dw6().p(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dF(A.de(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.du6().p(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.F(A.dYF(C.b.v(k,$.dut(),new A.bTH())),$.dvm(),""),$.duo(),"on the 1st"),$.dwh(),new A.bTI()),$.dvR(),new A.bTJ()),$.duP(),new A.bTK()),$.dvK(),new A.bTL()),$.du4(),new A.bTM()),$.duZ(),new A.bTN()),$.dxa(),new A.bTP()),$.dvV(),new A.bTQ()),$.dvq(),new A.bTR()),$.dwZ(),new A.bTS()),$.dv8(),new A.bTT())
u=$.dv1()
w=C.b.v(C.b.v(C.b.v(B.ao(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(B.ao(C.b.F(C.b.F(C.b.v(B.C(w,u,""),$.dx3(),new A.bTU()),$.dtC(),""),$.dvX(),"gas "),$.dvn(),new A.bTV(),null),$.duY(),new A.bTW()),$.dwp(),"split it "),$.dtN(),"between "),$.dwj(),new A.bTX()),$.dui(),"split it in half"),$.duM(),new A.bTY()),$.dvd(),A.e6K()),$.due(),new A.bU_()),$.dty(),new A.bU0()),$.dtX(),new A.bU1()),$.duE(),new A.bU2(),null),$.dwo(),new A.bU3()),$.dwI(),new A.bU4()),$.dwE(),new A.bU5())
u=$.dx2()
w=B.C(w,u,"last Saturday")
u=$.dx1()
k=C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(B.C(w,u,"weekly shop"),$.dtL(),"refund for bottles"),$.duV(),"every month on the 31st"),$.dvD(),new A.bU6()),$.dtQ(),"cashback"),$.duz(),new A.bU7()),$.dwq(),new A.bU8())
if(!$.w2)k=A.amP(k)
o=$.dvi().p(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dtK().p(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dw9().p(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dF(A.de(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ap(A.bC(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
amP(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bTl(),b3=$.dvI().p(b4)
if(b3==null)b3=$.dvy().p(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dF(A.de(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.ja(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.ja(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.duc().p(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dF(A.de(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.ja(v,w)/2)}r=$.dwi().p(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ja(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iu(w))}p=$.dvO().p(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ja(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.amO(w))/100)}o=$.dvQ().p(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ja(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.amO(w))/100)}n=$.dtP().p(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bC(v)
u=w[1]
u.toString
t=v-A.bC(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.duH().p(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bC(v)
u=w[3]
u.toString
t=v-A.bC(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dvG().p(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bC(v)
v=t>0?t:A.amO(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.ja(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.ja(v,w))}k=$.dwg().p(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.duA().p(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bC(v)
u=w[2]
u.toString
t=v-A.bC(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dtR().p(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bC(v)
u=w[3]
u.toString
t=v-A.bC(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dwb().p(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.duF().p(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dwr().p(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.ja(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iu(w))}e=$.duq().p(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.ja(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.ja(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.duG().p(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.ja(v,w)/2)}a0=$.dvE().p(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ja(v,q)
w=D.km.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dvr().p(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.ja(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.amO(w))/100)}a3=$.dvs().p(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.ja(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.amO(w))/100)}a4=$.dvo().p(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.ja(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.ja(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dvJ(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.q)(w),++a5){u=w[a5]
a6=u.a.p(b4)
if(a6==null)continue
a7=new A.bTk(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.ja(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.ja(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aV(a8,null)
a8=b0==null?D.VJ.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.km.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.ezA.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dvp().p(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dF(A.de(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.ja(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.ja(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.DL(b4)
return w==null?b4:w},
Xt(d){var w,v,u,t,s=B.I(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b5(0,d),w=new B.dC(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cA(t))}return s},
bUh(d,e){var w,v,u,t,s,r,q=$.w2
$.cQs=$.w2=!0
w=d+" "+e
v=A.Dy(w)
u=A.amP(v)
t=A.amP(A.Dy(d))
s=A.amP(A.Dy(e))
$.w2=q
$.cQs=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.dZj(d,e))return!0
r=A.Xt(w)
return r.Ni(A.Xt(t))&&r.Ni(A.Xt(s))&&!r.Ni(A.Xt(u))},
amO(d){var w=B.aV(d,null)
if(w==null)w=D.dCk.h(0,d.toLowerCase())
return w==null?0:w},
ja(d,e){var w=A.bC(e),v=A.dF(A.de(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.c.gG(v).e.b*12?w/100:w},
dYB(d){return A.dF(A.de(d).a).length!==0},
dYC(k9,l0,l1,l2,l3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3=null,k4="same again",k5="delete that",k6="swap them",k7=$.cVL().p(l2),k8=k7==null?k3:k7.b[1]
if(k8!=null){k7=C.b.c5(k8,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.y(k7).i("n<1>")
v=B.w(new B.n(k7,new A.bT5(),w),w.i("u.E"))
if(v.length>1){u=B.c([],x.R)
for(k7=v.length,w=x.a,t=l1,s=0;s<v.length;v.length===k7||(0,B.q)(v),++s,t=q){r=l0.aT(C.j,"create a category "+v[s],l3)
q=B.w(t,w)
p=r.b
C.c.C(q,p)
C.c.C(u,p)}k9.bk=k9.aY=k9.bg=""
return new B.H(t,u,F.aG)}}k7=B.c([],x.R)
for(w=J.aT(l1),q=w.gH(l1);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k7.push(p)}n=new A.bTj(k9,l1)
m=$.dvW().p(l2)
l=m==null?k3:l0.qI("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aV(l1,new A.bT6())
k=B.aA(new B.n(q,new A.bT7(l),q.$ti.i("n<u.E>")))
if(k!=null){k7=m.b[2]
k7.toString
return n.$2(k,C.h.a7(A.bC(k7)*100))}}q=$.duR()
if(q.b.test(l2)){j=B.aA(w.aV(l1,new A.bT9()))
if(j==null)return new B.H(l1,C.j,B.I(x.a))
j.e=!0
j.db=null
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([j],x.a))}i=B.aA(l1)
h=B.aA(k9.jt)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l1)===k9.jt.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=k9.eM
if(!p.b.test(o)){q=$.dtD()
q=q.b.test(l2)}}}if(q){i.db=null
i.db=i.aS()
i.c=h.c
i.b=h.b
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([i],x.a))}g=B.aA(l1)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k3
if(q){f=$.duW().p(l2)
if(f==null)f=$.cVH().p(l2)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bC(p)*100
q=p}else q=!1
if(q)k9.bP="minus "+B.e(f.b[1])
q=$.dwD().p(l2)
e=q==null?k3:q.b[1]
if(e!=null){q=$.dwR()
p=k.c
q=q.b.test(p)}else q=!1
if(q)k9.bP="and water bill "+e}q=$.dtv().p(l2)
d=q==null?k3:q.b[1]
if(d!=null&&w.gaE(l1))k9.bP="make it "+d
q=$.dwt()
if(q.b.test(l2)){q=B.aA(l1)
q=(q==null?k3:q.z)==null}else q=!1
if(q)k9.bP="monthly"
a0=B.aA(l1)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k3
if(q){a1=$.dul().p(l2)
q=$.dvL().p(l2)
a2=q==null?k3:q.b[1]
q=$.dtp().p(l2)
a3=q==null?k3:q.b[1]
a4=A.de(l2).a
if(a4.length===1&&C.c.gT(a4).a===D.Y){q=C.c.gT(a4).e
if((q==null?0:q)>=100){q=C.c.gT(a4).e
q.toString
a5=q}else{q=C.c.gT(a4).d
a5=q}}else a5=0
a6=$.dtx().p(l2)
q=$.dtY().p(l2)
if(q==null)a7=k3
else{q=q.b[1]
a7=q==null?k3:q.toLowerCase()}q=$.dvx()
if(q.b.test(l2))k9.bP="twice"
q=$.dvu()
if(q.b.test(l2))k9.bP=k4
q=$.dw3().p(l2)
a8=q==null?k3:q.b[1]
if(a8!=null)k9.bP="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a7(A.bC(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.cVP().p(l2)
b0=q==null?k3:q.b[1]
if(b0!=null&&A.bC(b0)*100>Math.abs(k.a))k9.bP="make it "+b0
q=$.dw1().p(l2)
b1=q==null?k3:q.b[1]
if(b1!=null&&k.a<0&&A.bC(b1)*100<Math.abs(k.a))k9.bP="minus "+b1
q=$.dwm().p(l2)
b2=q==null?k3:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iu(b2))
b3=$.dvS().p(l2)
if(b3!=null){k7=b3.b
w=k7[1]
w.toString
w=A.iu(w)
k7=k7[2]
k7.toString
a9=w*C.h.a7(A.bC(k7)*100)
return a9===Math.abs(k.a)?new B.H(l1,C.j,B.I(x.a)):n.$2(k,a9)}b4=$.dvY().p(l2)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.d3H(l0,o)){q=p[2]
q.toString
q=!C.b.ab(q,"saving")}b5=b4}else b5=k3
if(q){q=b5.b
k9.bP="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dwC().p(l2)
b6=q==null?k3:q.b[1]
if(b6!=null)k9.bP="delete "+b6
q=$.dvf().p(l2)
b7=q==null?k3:q.b[1]
if(b7!=null){q=A.d3H(l0,b7)
b8=b7}else{b8=k3
q=!1}if(q)k9.bP="put it under "+B.e(b8)
if(a2!=null&&A.bC(a2)*100<Math.abs(k.a))k9.bP="make it "+a2
if(a3!=null&&A.bC(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a7(A.bC(a3)*100))
k9.bP="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.duT()
p=k9.eM
q=q.b.test(p)&&!k9.n5}if(q){q=a6.b
k9.bP=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a8(a5,100)===C.e.a8(q,100)}else q=!1
if(q)k9.bP="make it "+C.h.ap(a5/100,2)
q=$.dtB()
if(q.b.test(l2)&&w.gt(l1)>1&&k9.jt.length===0)k9.bP="put it together"
q=$.dvB().p(l2)
b9=q==null?k3:q.b[1]
if(b9!=null&&C.b.bM(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aS()
k.c=A.l0(b9)
return new B.H(l1,C.j,B.aG([k],x.a))}if(!(a7!=null&&C.c.B(B.c(k.c.toLowerCase().split(" "),x.s),new A.bTa(a7)))){q=$.duy()
q=q.b.test(l2)}else q=!0
if(q)return new B.H(l1,C.j,B.I(x.a))}c0=$.dwd().p(l2)
if(c0!=null)k9.bP="scrap that, "+B.e(c0.b[1])
c1=$.cVJ().p(l2)
if(c1!=null){q=c1.b
k9.bP=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l1)>1)if(k9.jt.length===0){q=$.cVQ().p(l2)
q=(q==null?k3:q.b[1])!=null}if(q)k9.bP="all "+B.e($.cVQ().p(l2).b[1])
if(w.gaE(l1)){q=$.dtG()
q=q.b.test(l2)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.duJ().p(l2)
c2=q==null?k3:q.b[1]
if(c2!=null&&w.gaE(l1))k9.bP="no "+c2
q=$.dua()
if(q.b.test(l2)){q=$.cVG()
p=k9.eM
q=!q.b.test(p)}else q=!1
if(q)k9.bP=k5
q=$.dvP().p(l2)
c3=q==null?k3:q.b[1]
if(c3!=null){q=$.cVO()
p=k9.eM
q=q.b.test(p)}else q=!1
if(q)k9.bP=c3+" percent off"
q=$.cVO()
if(q.b.test(l2))return new B.H(l1,C.j,B.I(x.a))
c4=B.aA(l1)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dvz().p(l2)
c5=q==null?k3:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a7(A.bC(c5)*100))
q=$.dvU().p(l2)
c6=q==null?k3:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a7(A.bC(c6)*100))}if(k7.length===0)return k3
c7=C.c.gG(k7)
q=$.du_()
if(q.b.test(l2)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b5(0,l2),p=new B.dC(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.ap(c8,k3))}if(B.bk(q,0,x.S).aM(0,new A.bTb(q)))return new B.H(l1,C.j,B.I(x.a))}q=$.dwB()
if(q.b.test(l2)&&k7.length>1){k=k7[k7.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dvA()
p=k9.eM
if(q.b.test(p)){q=$.cTd()
q=q.b.test(l2)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dx6().p(l2)
d0=q==null?k3:q.b[1]
if(d0!=null&&C.h.a7(A.bC(d0)*100)===Math.abs(c7.a))return new B.H(l1,C.j,B.I(x.a))
q=$.dw_().p(l2)
d1=q==null?k3:q.b[1]
if(d1!=null)k9.bP="no it was "+d1
q=$.dtF().p(l2)
d2=q==null?k3:q.b[1]
if(d2!=null)k9.bP="put that in a new category "+d2
d3=$.duC().p(l2)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l2)}else q=!0
else q=!1
if(q)k9.bP=k5
d4=$.dwT().p(l2)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bC(d5)*100<Math.abs(c7.a))k9.bP=d5+" of that was "+d6}q=$.du8().p(l2)
d7=q==null?k3:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l2)}else q=!1
if(q)k9.bP="minus "+d7
q=$.dtU().p(l2)
d8=q==null?k3:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
k9.bP=q.b.test(d8)?k5:"delete "+d8}if(c7===w.gG(l1))for(q=$.dv0(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.p(l2)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fO(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
k9.bP=B.fO(p,"{2}",q,0)
break}q=$.duO().p(l2)
e0=q==null?k3:q.b[1]
if(!(C.c.B($.dtS(),new A.bTc(l2))&&l0.qI(l2)==null))q=e0!=null&&C.h.a7(A.bC(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.duS()
if(!q.b.test(l2)){q=$.dx0()
if(q.b.test(l2)){q=$.dvM()
p=k9.eM
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.H(l1,C.j,B.I(x.a))
e1=$.dv5().p(l2)
e2=$.dwF().p(l2)
if(c7===w.gG(l1))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.d3J(e1)
else{e2.toString
e3=1-A.d3J(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a7(Math.abs(c7.a)*e3))}q=$.dvl().p(l2)
e4=q==null?k3:q.b[1]
if(e4!=null)k9.bP="add a note "+e4
q=$.dwa()
if(q.b.test(l2))k9.bP=k4
e5=new A.bTh(k7)
e6=$.dwu().p(l2)
e7=$.duI().p(k9.eM)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a7(A.bC(q)*100)
p=e7.b[1]
p.toString
p=q*A.iu(p)===Math.abs(c7.a)
q=p}if(q)return new B.H(l1,C.j,B.I(x.a))
e8=$.dwl().p(l2)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a7(A.bC(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.cVI().p(l2)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)k9.bP="delete "+B.e(e9.b[1])
f0=$.dur().p(l2)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
f1=$.du2().p(l2)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aS()
k7=f2.d
f2.d=B.av(B.N(k7),B.X(k7),B.ak(k7)-1,0,0,0,0)
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([f2],x.a))}}f3=$.dvb().p(l2)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a7(A.bC(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a7(A.bC(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dww().p(l2)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k7,new A.bTd(C.h.a7(A.bC(p)*100)),x.i)
if(f5.gt(0)===1){k7=f5.gT(0)
q=q[1]
q.toString
return n.$2(k7,C.h.a7(A.bC(q)*100))}}f6=$.dwV().p(l2)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k7=q[2]
k7.toString
return n.$2(k,C.h.a7(A.bC(k7)*100))}}f7=$.dwG().p(l2)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k7=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k7)+C.h.a7(A.bC(q)*100))}}if(k7.length===2){q=$.dwY()
q=q.b.test(l2)}else q=!1
if(q)k9.bP=k6
f8=$.du9().p(l2)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k3
q=!1}if(q)k9.bP="delete "+B.e(b5.b[1])
f9=$.du7().p(l2)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dF(A.de(q).a).length!==0}b5=f9}else b5=k3
if(q){q=b5.b
k9.bP="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dx_().p(l2)
g0=q==null?k3:q.b[1]
q=c7.db
g1=q==null?k3:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a7(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a7(g1/A.iu(g0)))
g2=B.a0(new B.n(k7,new A.bTe(),x.i))
if(g2!=null){q=$.dtr()
q=q.b.test(l2)}else q=!1
if(q){for(w=k7.length,s=0;s<w;++s){k=k7[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.bu(k7,x.a))}g3=$.dv9().p(l2)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a7(A.bC(o)*100)
p=o}else p=!1
if(p){k7=q[2]
k7.toString
return n.$2(k,C.h.a7(A.bC(k7)*100))}}g4=$.dva().p(l2)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k7=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k7)+C.h.a7(A.bC(q)*100))}}g6=$.dwy().p(l2)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k7=q[1]
k7.toString
n.$2(g7,C.h.a7(A.bC(k7)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a7(A.bC(q)*100))
return new B.H(l1,C.j,B.aG([g7,g8],x.a))}}g9=$.dv7().p(l2)
if(g9!=null){q=g9.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8){k7=g7.a
n.$2(g7,Math.abs(g8.a))
n.$2(g8,Math.abs(k7))
return new B.H(l1,C.j,B.aG([g7,g8],x.a))}}q=$.dwS().p(l2)
h0=q==null?k3:q.b[1]
if(h0!=null)if(k7.length===1&&e5.$1(h0)!=null)k9.bP=k5
if(k7.length>1){h1=$.dvj().p(l2)
q=h1==null
h2=q?k3:h1.b[1]
if(h2==null)h2=q?k3:h1.b[2]
if(h2!=null&&e5.$1(h2)!=null)k9.bP="delete "+h2
f=$.duk().p(l2)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
k9.bP="everything except "+B.e(q[1])+" was "+B.e(q[2])}h3=$.dun().p(l2)
if(h3!=null&&C.c.gE(k7).c.length!==0)k9.bP=(C.c.gE(k7).c+" and "+c7.c+" "+B.e(h3.b[1])).toLowerCase()}h4=$.dwX().p(l2)
if(h4!=null){q=h4.b
p=q[1]
p.toString
h5=e5.$1(p)
if(h5!=null){p=q[2]
p.toString
p=A.dF(A.de(p).a).length!==0
k=h5}else{k=k3
p=!1}if(p){k.db=null
k.db=k.aS()
k7=q[2]
k7.toString
k.c=A.l0(k7)
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([k],x.a))}}b0=$.dv2().p(l2)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k7=g7.a
q=g8.a
w.V(l1,g8)
return n.$2(g7,Math.abs(k7)+Math.abs(q))}}h6=$.dwJ().p(l2)
if(h6==null)h7=k3
else{q=h6.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h7=e5.$1(q)}if(h7!=null)return n.$2(h7,Math.abs(h7.a)*2)
h8=$.dw0().p(l2)
if(h8==null)h9=k3
else{q=h8.b[1]
q.toString
h9=e5.$1(q)}if(h9!=null){h9.db=null
h9.db=h9.aS()
k7=h8.b[2]
k7.toString
h9.c=A.l0(k7)
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([h9],x.a))}if(c7===w.gG(l1)){i0=Math.abs(c7.a)
q=$.dxc()
if(q.b.test(l2)&&i0>=1000)return n.$2(c7,C.e.a8(i0,10))
q=$.dxb()
if(q.b.test(l2))return n.$2(c7,i0*10)
q=$.dx4()
if(q.b.test(l2))return n.$2(c7,i0*2)
q=$.dx8().p(l2)
d5=q==null?k3:q.b[1]
if(d5==null){q=$.dwk().p(l2)
d5=q==null?k3:q.b[1]}a9=d5==null?0:C.h.a7(A.bC(d5)*100)
if(a9>i0&&a9<=i0*2)return n.$2(c7,a9)}i1=$.dwU().p(l2)
if(i1!=null){q=i1.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k3:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a7(A.bC(q)*100)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dvg()
if(q.b.test(l2)){c7.db=null
c7.db=c7.aS()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([c7],x.a))}i2=$.dtu().p(l2)
if(i2!=null){q=x.X
l=B.a0(new B.n(new B.hS(w.j9(l1,new A.bTf(),x.T),q),new A.bTg(i2),q.i("n<u.E>")))
if(l!=null)k9.bP=B.e(i2.b[1])+" in a new category "+l}q=$.dux().p(l2)
i3=q==null?k3:q.b[1]
if(i3!=null){a9=C.h.a7(A.bC(i3)*100)
i0=Math.abs(c7.a)
if(a9>i0&&a9<=i0*3/2)return n.$2(c7,a9)}q=$.dtz().p(l2)
i4=q==null?k3:q.b[1]
if(i4!=null){q=$.cVG()
p=k9.eM
q=q.b.test(p)}else q=!1
if(q)k9.bP="delete "+i4
q=$.dvC()
if(q.b.test(l2)){q=B.b("\\bhalf\\b",!1,!1)
p=k9.eM
q=q.b.test(p)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.duL()
if(q.b.test(l2)&&k7.length>1)return new B.H(l1,C.j,B.I(x.a))
q=$.dv_().p(l2)
i5=q==null?k3:q.b[1]
if(i5!=null&&k7.length>1&&C.h.a7(A.bC(i5)*100)===C.c.cv(k7,0,new A.bT8(),x.S))return new B.H(l1,C.j,B.I(x.a))
q=$.dtt().p(k9.eM)
i6=q==null?k3:q.b[1]
if(i6!=null){q=$.dtA()
q=q.b.test(l2)}else q=!1
if(q)k9.bP=l2+" "+i6
q=$.dwz()
if(q.b.test(l2)&&k7.length>1)k9.bP=k6
k7=$.dtO().p(l2)
d6=k7==null?k3:k7.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.b.ab(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aS()
c7.c=A.l0(d6)
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([c7],x.a))}k7=$.du0().p(l2)
i7=k7==null?k3:k7.b[1]
if(i7!=null)k9.bP="that was "+(C.b.ab(i7,"the ")?"on ":"")+i7
k7=$.du1()
if(k7.b.test(l2)){i8=c7.d
c7.db=null
c7.db=c7.aS()
c7.d=B.av(B.N(i8),B.X(i8),B.ak(i8)-1,0,0,0,0)
k9.bk=k9.aY=k9.bg=""
return new B.H(l1,C.j,B.aG([c7],x.a))}k7=$.dvT().p(l2)
i9=k7==null?k3:k7.b[1]
if(i9!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a7(A.bC(i9)*100))
k7=$.dvH().p(l2)
k7=k7==null?k3:k7.b[1]
j0=A.iu(k7==null?"":k7)
if(j0>1)return n.$2(c7,Math.abs(c7.a)*j0)
k7=$.dx5()
if(k7.b.test(l2))return new B.H(l1,C.j,B.I(x.a))
k7=$.dub()
if(k7.b.test(l2))k9.bP=k5
j1=$.duU().p(l2)
if(j1!=null){k7=j1.b
q=k7[1]
k9.bP="minus "+B.e(q==null?k7[2]:q)}k7=$.dwe()
if(k7.b.test(l2))k9.bP="start over"
k7=$.dvF().p(l2)
j2=k7==null?k3:k7.b[1]
if(j2!=null){a9=C.h.a7(A.bC(j2)*100)
i0=Math.abs(c7.a)
if(C.e.S(i0,100)===0&&a9>i0&&a9<i0+100)return n.$2(c7,a9)}j3=$.dwc().p(l2)
k7=j3==null
j4=k7?k3:j3.b[1]
if(j4==null)j4=k7?k3:j3.b[2]
if(j4!=null)k9.bP="no it was "+j4
k7=$.dtq()
q=k9.eM
j5=k7.b.test(q)&&c7===w.gG(l1)?$.dws().p(l2):k3
k7=$.dvN().p(l2)
if(k7==null)k7=j5
k7=k7==null?k3:k7.b[1]
j6=A.iu(k7==null?"":k7)
if(j6>1)return n.$2(c7,Math.abs(c7.a)*j6)
j7=$.dx7().p(l2)
if(j7!=null){k7=j7.b
w=k7[2]
if(w==null){k7=k7[3]
k7.toString}else k7=w
a9=C.h.a7(A.bC(k7)*100)
i0=Math.abs(c7.a)
if(a9>i0&&a9<i0*2)return n.$2(c7,a9)}j8=$.dvt().p(l2)
if(j8!=null){k7=j8.b
k9.bP="plus "+B.e(k7[1])+" "+B.e(k7[2])}k7=$.dum()
if(k7.b.test(l2)){a9=k9.qp
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.H(l1,C.j,B.I(x.a))}if(c7.z!=null){k7=$.dvw()
k7=k7.b.test(l2)}else k7=!1
if(k7)k9.bP="not monthly"
if(c7.z==null)j9=k3
else{k7=$.duv().p(l2)
j9=k7==null?k3:k7.b[1]}if(j9!=null)return n.$2(c7,C.h.a7(A.bC(j9)*100))
k7=$.dvh()
if(k7.b.test(l2))return new B.H(l1,C.j,B.I(x.a))
k7=$.dug().p(l2)
if(k7==null)k0=k3
else{k7=k7.b[1]
k0=k7==null?k3:k7.toLowerCase()}if(k0!=null){switch(k0){case"third":k7=3
break
case"quarter":k7=4
break
default:k7=2
break}return n.$2(c7,C.h.a7(Math.abs(c7.a)/k7))}k7=$.dw7().p(l2)
k1=k7==null?k3:k7.b[1]
if(k1!=null&&A.dF(A.de(k1).a).length!==0)k9.bP=k1+" "+C.h.ap(Math.abs(c7.a)/100,2)
k2=$.dw8().p(l2)
if(k2!=null){k7=k2.b[1]
k7.toString
k7=A.dF(A.de(k7).a).length!==0}else k7=!1
if(k7){a9=C.h.ap(Math.abs(c7.a)/100,2)
k7=k2.b
w=k7[1]
k7=k7[2]==null?a9:C.h.ap(A.bC(a9)/2,2)
k9.bP=B.e(w)+" "+k7}return k3},
A(d){return B.b(d,!1,!1)},
iu(d){var w=B.aV(d,null)
if(w==null)w=D.VJ.h(0,d.toLowerCase())
return w==null?0:w},
cQh(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dxH()
if(q.b.test(e)){q=$.dxO()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dyH()
if(q.b.test(e)){w=$.w2
$.w2=!0
v=A.amP(A.Dy(d))
$.w2=w
q=!A.Xt(d).Ni(A.Xt(v))}else q=!1
if(q)return!1
q=C.b.W(d)
u=C.b.W(e)
t=q+" # "+u
if(f){s=$.dxJ()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.c.B($.dyB(),new A.bUW(t))&&!A.dYT(d,e))return!0
if(A.dYG(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bUh(d,e))return!0
q=$.pC()
if(!q.b.test(e))return!1
q=$.dyi().p(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dF(A.de(r).a).length!==0}else q=!1
return q},
dYT(d,e){var w,v,u=$.dyC()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dF(A.de(d).a)
v=A.dF(A.de(e).a)
return w.length!==0&&v.length!==0&&C.c.gE(C.c.gG(w).e.a)!==C.c.gE(C.c.gG(v).e.a)},
dYR(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.b.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.al(o)
if(n.gt(o)===1){w=$.cVX()
w=w.b.test(p)}else w=!1
if(w)d.bO=p
w=g.a
v=J.al(w)
if(v.gt(w)===f.length){u=$.dyK()
u=u.b.test(h)}else u=!1
if(u){u=B.bk(w,0,x.a)
t=B.F(u)
d.kD=new B.ec(new B.n(u,new A.bV4(f),t.i("n<u.E>")),new A.bV5(),t.i("ec<u.E,l>")).cv(0,-1,new A.bV6(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a1E()
if(t.b.test(h)){u=$.pC()
u=!u.b.test(h)}}}if(u)d.ve=v.bK(w,g.c.gT(0))
if(n.gt(o)===1){o=$.dxA()
o=o.b.test(h)}else o=!1
if(o)d.qm=!0
s=d.o5
d.o5=""
if(s.length!==0){d.qn=s
return}o=!0
if(f.length!==0)if(!d.fn)if(v.gt(w)===f.length){n=$.dyN()
if(!n.b.test(h)){o=$.avB()
o=o.b.test(h)||!e.eP(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bk(w,0,x.a),u=J.a_(n.a),n=n.b,t=new B.bW(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a2(B.aX())
q=r.a
if(!A.AA(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.c.gT(o)].c.length!==0&&v.h(w,C.c.gT(o)).c!==f[C.c.gT(o)].c&&v.h(w,C.c.gT(o)).a===f[C.c.gT(o)].a
d.iS=n
if(o.length!==0&&!n)return
d.qn=h
d.mp=f},
dYO(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.e7.length===0?m:$.dyM().p(f)
if(l!=null){w=l.b
d.bP=B.e(w[1])+"."+B.e(w[2])}w=$.a1E()
if(w.b.test(f))return!1
v=$.dxv().p(f)
u=$.dxu().p(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cNo(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.q)(s),++p)w.push(q+s[p])
d.e7=w
d.bk=d.aY=d.bg=""
return!0}w=$.cVR().p(f)
o=w==null?m:w.b[1]
if(o==null||!e.eP(o))return!1
n=C.b.F(d.bg,". ","")
if(d.e7.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.e7
if(r.length===0)w.push(n)
else C.c.C(w,r)
w.push(o)
s=A.cNo(e,C.c.aa(w," and "))
if(s.length<2)return!1
d.e7=s
d.bk=d.aY=d.bg=""
return!0},
Dz(d,e){var w,v=A.de(e).a,u=B.a0(new B.n(v,new A.bUl(),B.y(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
dYJ(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dxI().p(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bUH()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bP=B.e(v[5])+" "+C.h.ap(s,2)
return d3}}r=d5.vd
q=d5.t9
p=d5.ta
d5.vd=null
d5.t9=!1
d5.ta=""
w=J.aT(d7)
o=B.aA(w.aV(d7,new A.bUo()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dy7()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bo(r.b)
d5.bk=d5.aY=d5.bg=""
return new B.H(d7,C.j,B.aG([n],x.a))}v=$.dyX()
if(v.b.test(d8))return new B.H(d7,C.j,B.I(x.a))}m=$.dyY().p(d8)
if(m==null)m=$.dyE().p(d8)
l=$.dxY().p(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.Dz(o,v)
if(s===j)return new B.H(d7,C.j,B.I(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.vd=new B.d(w.bK(d7,o),j)
o.db=null
o.db=o.aS()
o.bo(s)
d5.bk=d5.aY=d5.bg=""
return new B.H(d7,C.j,B.aG([o],x.a))}}if(q){v=$.dxL()
v=v.b.test(d8)}else v=!1
if(v){d5.t9=!0
return new B.H(d7,C.j,B.I(x.a))}i=$.dxQ().p(d8)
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
s=A.Dz(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.t9=!0
d5.qp=s
d5.bk=d5.aY=d5.bg=""
return new B.H(d7,C.j,B.I(x.a))}}f=d5.lD
v=!1
if(f!=null)if(d5.fz.length!==0)if(f<w.gt(d7))if(C.c.aM(d5.fz,new A.bUp(d7))){v=$.cVY()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.fz,t=u.length,e=0;e<u.length;u.length===t||(0,B.q)(u),++e)v.push(w.h(d7,u[e]))
n.bo(C.c.cv(v,Math.abs(n.a),new A.bUq(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.fz=B.c([],x.t)
d5.lD=null
d5.n5=!1
d5.bk=d5.aY=d5.bg=""
w=B.aG([n],x.a)
w.C(0,v)
return new B.H(d7,C.j,w)}a0=d5.ve
a1=d5.mq
a2=d5.kE
d5.ve=-1
d5.mq=!1
d5.kE=""
a3=$.dy3().p(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.Dz(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aS()
o.bo(s)
d5.bk=d5.aY=d5.bg=""
return new B.H(d7,C.j,B.aG([o],x.a))}}a4=d5.ei
d5.ei=""
if(a4.length!==0){s=$.cLN().p(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.Dz(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bk=d5.aY=d5.bg=""
d5.bP=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dyQ().p(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eP(a5)){d5.ei=a5
return new B.H(d7,C.j,B.I(x.a))}a6=d5.bO
d5.bO=""
a7=a6.length===0?d3:$.dy6().p(d8)
if(a7!=null){v=$.cVX().p(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.b.dg(a6,u,u+v,t)
s=E.oG(d6.aT(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aS()
o.bo(Math.abs(s.a))
d5.bO=a8
d5.bk=d5.aY=d5.bg=""
return new B.H(d7,C.j,B.aG([o],x.a))}}a9=$.dxp().p(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.v_(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.bUz(b1))){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.q)(v),++e){n=v[e]
n.db=null
n.db=n.aS()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bk=d5.aY=d5.bg=""
return new B.H(d7,C.j,B.bu(v,x.a))}}v=$.dxs()
if(v.b.test(d8)){d5.mq=!0
return new B.H(d7,C.j,B.I(x.a))}if(a1){v=$.dyf()
v=v.b.test(d8)}else v=!1
if(v)return new B.H(d7,C.j,B.I(x.a))
b2=$.dxd().p(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.Dz(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f0(b3,s)<32)return new B.H(d7,C.j,B.I(x.a))}b4=$.dyO().p(d8)
if(b4!=null)d5.bP="rounded up to "+B.e(b4.b[1])
b5=new A.bUm(d7)
b6=new A.bUn(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dxj().p(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a0(d6.aT(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bUA(b8))}b9=$.dy_().p(d8)
if(b9!=null){c0=w.aV(d7,new A.bUB()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bk=d5.aY=d5.bg=""
return d6.aT(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dyp().p(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.v_(C.b.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bUC(b0))
u=$.cVS()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bUD())}u=$.dyw()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.n6
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.d3N(v)
u=B.y(v).i("jJ<1,aJ>")
v=B.w(new B.jJ(v,b5,u),u.i("u.E"))
c2=v}}if(J.aC(c2)!==0){d5.n6=""
return b6.$2(c2,new A.bUE())}}v=$.a1E()
u=!1
if(!v.b.test(d8)){v=$.dxG()
if(v.b.test(d8)){v=$.dyg()
if(!v.b.test(d8))if(d6.eP(d8)){v=$.dyI()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.H(d7,C.j,B.I(x.a))
c3=d5.e_
d5.e_=!1
if(c3){v=$.pC()
v=v.b.test(d8)}else v=!1
if(v){s=$.cLN().p(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.Dz(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bUF(c0))}}v=$.dyR()
if(v.b.test(d8)){d5.e_=!0
return new B.H(d7,C.j,B.I(x.a))}c4=new A.bUI()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dxz().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.p(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.H(d7,C.j,B.I(x.a))
if(v.test(d8)){d5.e_=!0
c0=Math.abs(o.a)
f=C.e.a8(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.H(d7,C.j,B.I(x.a))
return b6.$2(B.c([o],x.R),new A.bUG(f,c0))}v=$.dxn()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bUr())
c5=$.dy8().p(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.v_(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.v_(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bUs(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bUt(c5))}v=$.dyk()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bUu())}c6=$.dyx().p(d8)
v=B.c([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.c.aM(v,new A.bUv())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.b.dg(d8,c7.index,c6.gbp(),"the "+n.c)
d5.bP=d8}c8=$.dyT().p(d8)
if(c8!=null){n=B.aA(w.aV(d7,new A.bUw(c8)))
if(n!=null){d8=C.b.dg(d8,c8.b.index,c8.gbp(),"the "+n.c)
d5.bP=d8}}v=$.dxF().p(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.du(d7,new A.bUx(c9))
v=B.c([],x.s)
u=w.dM(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b2(u,u.gt(0),t.i("b2<aL.E>"))
t=t.i("aL.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.ta=C.c.gT(v).toLowerCase()
if(v.length>1)d5.n6=C.c.aa(v," and ")
if(v.length!==0)return new B.H(d7,C.j,B.I(x.a))}d1=w.gt(d7)<2?d3:$.dye().p(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.kE=w
return new B.H(d7,C.j,B.I(x.a))}v=$.dyd().p(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.bUy(d2))){if(a2.length!==0){d5.bP="the "+d2+" "+a2
return d3}d5.ta=d2}return d3},
dYS(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dy5()
if(c5.b.test(c9))c6.bP="new category"
w=A.dYC(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aT(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bV9(v)
if(v.length!==0){p=$.dxN().p(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dxM().p(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iu(C.c.gG(o.split(" ")))
m=n===0?v:B.bh(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aC(m)>1){for(c5=J.a_(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aS()
u=v.a
t=Math.abs(C.h.a7(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bk=c6.aY=c6.bg=""
return new B.H(c8,C.j,B.bu(m,x.a))}}l=$.dxt().p(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bP=k+" was "+B.e(l.b[3])
t=$.dxT().p(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bP="that was "+C.c.gG(j.split(" "))+"'s treat"
i=$.dyb().p(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bP="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bP="that was "+B.e(t[2])+"'s treat"}}h=$.dxZ().p(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bP="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dxX().p(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bP="no it was "+g
f=$.dyl().p(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bP="delete "+e
t=$.dxk().p(c9)
d=t==null?c4:t.b[1]
t=$.dyt().p(c6.eM)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bP=a0+" "+d
a1=C.c.gG(v)
a2=$.dyz().p(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.Dz(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aS()
a1.bo(a3)
c6.bk=c6.aY=c6.bg=""
return new B.H(c8,C.j,B.aG([a1],x.a))}}}a5=B.aA(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dy2()
v=v.b.test(c9)}if(v){a1=E.oG(c7.aT(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bk=c6.aY=c6.bg=""
v=B.w(u.fF(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.H(v,B.c([a1],c5),F.aG)}}if(u.ga2(c8)){v=$.cW_()
v=v.b.test(c9)}else v=!1
if(v)return new B.H(c8,C.j,B.I(x.a))
v=$.cW_().p(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.bV7(a6)))c6.bP="delete "+a6
a7=c6.qo
c6.qo=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pC()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aT(C.j,"lunch "+c9,d0).b
v=J.al(a3)
if(v.gt(a3)===1){a1.bo(Math.abs(v.gT(a3).a))
c6.bk=c6.aY=c6.bg=""
return new B.H(c8,C.j,B.aG([a1],x.a))}}a8=$.dyJ().p(c9)
if(a8!=null)c6.bP="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dxq().p(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.d7(t)
b0=C.h.ap((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bP=v}b1=c6.lF
c6.lF=D.Nn
v=$.dyS()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.lF=v}v=$.dxo().p(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.I(v)
for(v=B.bk(c8,0,v),s=J.a_(v.a),v=v.b,r=new B.bW(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a2(B.aX())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c9(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bk=c6.aY=c6.bg=""
return new B.H(c8,C.j,t)}}b4=B.aA(u.aV(c8,new A.bV8()))
v=$.dyu().p(c9)
if(v==null)v=$.dxy().p(c9)
b5=v==null?c4:v.b[1]
b6=$.dxP().p(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.v_(s,"")
s=t[2]
s.toString
b8=c7.v_(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eP(b3)){r=t[2]
r.toString
r=c7.eP(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a8(o,2)
c0=b4.aS()
c0.db=null
c0.bo(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.l0(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fu(b8)
b4.db=null
b4.db=b4.aS()
b4.bo(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.l0(v)}else b4.fu(b7)
c6.bk=c6.aY=c6.bg=""
v=x.a
u=B.w(c8,v)
u.push(c0)
return new B.H(u,B.c([c0],c5),B.aG([b4],v))}}t=b5==null
if(t){s=$.dxh().p(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a0(c7.aT(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aS()
a1.db=null
a1.d=c2
c6.bk=c6.aY=c6.bg=""
c6.qo=u.gt(c8)
v=x.a
u=B.w(c8,v)
u.push(a1)
return new B.H(u,B.c([a1],c5),B.I(v))}c5=B.c([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.N(t)===B.N(c2)&&B.X(t)===B.X(c2)&&B.ak(t)===B.ak(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.q)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aS()
a1.e=!1}c6.bk=c6.aY=c6.bg=""
return new B.H(c8,C.j,B.bu(c5,x.a))},
dYQ(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bP=C.b.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bV0())
w=$.dxm()
if(w.b.test(a2)){w=$.cVY()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dh(a1)){w=$.dxl()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.H(a1,C.j,B.I(x.a))
w=$.cL2()
if(w.b.test(a2))return d.e7.length===0?e:new B.H(a1,C.j,B.I(x.a))
w=J.aT(a1)
v=!1
if(w.B(a1,new A.bV1())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dxr()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.c.B(A.dF(A.de(a2).a),new A.bV2())}}}if(v)return new B.H(a1,C.j,B.I(x.a))
t=A.dYJ(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bP
s=d.lg
d.lg=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bP="of that "+s+" "+a2
return e}r=$.dxB().p(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.lg=v
w=w[1]
w.toString
d.bP=w
return e}if(A.dYO(d,a0,a2))return new B.H(a1,C.j,B.I(x.a))
q=A.dYS(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.n8
v=$.dxC()
d.n8=v.b.test(a2)
if(p){v=$.dyc()
v=v.b.test(a2)}else v=!1
if(v)return new B.H(a1,C.j,B.I(x.a))
v=w.aV(a1,new A.bV3())
o=B.w(v,v.$ti.i("u.E"))
n=B.aA(o)
m=d.dS
v=$.dxx()
d.dS=v.b.test(a2)
l=d.o6
v=$.dxg().p(a2)
v=v==null?e:v.b[1]
d.o6=v==null?"":v
k=d.kD
d.kD=-1
j=$.dyh().p(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bo(h-C.h.a7(h/w))
d.bk=d.aY=d.bg=""
return new B.H(a1,C.j,B.aG([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dxf().p(a2)
if(g!=null)d.bP="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dyW()
if(!v.b.test(a2)){v=$.dyv()
v=v.b.test(a2)}else v=!0
if(v){d.bk=d.aY=d.bg=""
return new B.H(a1,C.j,B.I(x.a))}v=$.dyV()
if(v.b.test(a2))d.bP="add a note"
f=m?$.dxw().p(a2):e
if(f!=null)d.bP="no, on the "+B.e(f.b[1])}v=A.dYN(d,a0,a1,a2,a3)
if(v==null)v=A.dYK(d,a0,a1,a2,a3)
if(v==null)v=A.dYI(d,a0,a1,o,a2,a3)
if(v==null)v=A.dYL(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.dYM(d,a0,a1,n,a2,a3)}else w=v
return w},
dYK(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.ke
d.ke=null
w=d.qn
d.qn=""
v=$.dys()
if(v.b.test(a1)){d.ke=D.dWy
d.bk=d.aY=d.bg=""
return new B.H(a0,C.j,B.I(x.a))}v=J.al(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dyU()
t=t.b.test(a1)}else t=!1
if(t){d.ke=f
return new B.H(a0,C.j,B.I(x.a))}if(u){s=f.a
w=f.b
v=$.cVT()
if(v.b.test(a1)){v=e.aT(C.j,w+" "+a1+" "+s,a2).b
if(J.db(v)){d.bk=d.aY=d.bg=""
u=x.a
t=B.w(a0,u)
C.c.C(t,v)
return new B.H(t,v,B.I(u))}return g}v=$.cLM().p(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.cTb()
u=!0
if(!v.b.test("and "+r)){v=$.cVU()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.ke=new B.d(s+" "+r,w)
return new B.H(a0,C.j,B.I(x.a))}v=$.cVZ().p(r)
q=v==null?g:v.b[1]
if(q==null)q=C.b.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eP(q)){d.ke=new B.d(s,q)
return new B.H(a0,C.j,B.I(x.a))}return g}u=$.a1g()
t=d.bg
if(u.b.test(t)){u=$.cVT()
u=!u.b.test(a1)&&e.eP(a1)}else u=!1
if(u){d.ke=new B.d(C.b.F(d.bg,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bk=d.aY=d.bg=""
return new B.H(a0,C.j,B.I(x.a))}p=$.dxU().p(a1)
if(p!=null){v=p.b[1]
v.toString
d.ke=new B.d(v,"")
d.bk=d.aY=d.bg=""
return new B.H(a0,C.j,B.I(x.a))}if(w.length!==0&&d.mp.length===v.gt(a0)){u=new A.bUJ(a0,d)
o=$.cVU().p(a1)
if(o!=null){v=o.b[1]
v.toString
d.ke=new B.d(v,w)
d.bk=d.aY=d.bg=""
return new B.H(u.$0(),C.j,B.I(x.a))}t=$.cLM().p(a1)
n=t==null?g:t.b[1]
if(d.iS&&n!=null&&e.eP(n))d.o5=n
t=$.pC()
if(t.b.test(a1))t=d.iS||A.dYP(w,a0,a1)
else t=!1
if(t){t=e.aT(C.j,w+" "+a1,a2).b
if(J.db(t)){d.bk=d.aY=d.bg=""
v=x.a
u=B.w(u.$0(),v)
C.c.C(u,t)
return new B.H(u,t,B.I(v))}}}u=$.cVR().p(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.b.j(m.toLowerCase(),"categor"))if(e.eP(m)){u=$.avB()
u=!u.b.test(m)&&!v.B(a0,new A.bUK(m))}if(u){d.ke=new B.d("",m)
d.bk=d.aY=d.bg=""
return new B.H(a0,C.j,B.I(x.a))}l=B.aA(v.aV(a0,new A.bUL()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dy4().p(a1)
k=u==null?g:u.b[1]
u=$.dxE().p(a1)
j=u==null?g:u.b[1]
i=e.cQ("present")
u=!1
if(k!=null)if(e.eP(k))if(!v.B(a0,new A.bUM(k))){v=$.avB()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dxK()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.ke=f
d.bk=d.aY=d.bg=""
return new B.H(a0,C.j,B.I(x.a))}}h=$.cVZ().p(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eP(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.ke=new B.d("",v)
d.bk=d.aY=d.bg=""
return new B.H(a0,C.j,B.I(x.a))}return g},
dYP(d,e,f){var w,v,u,t=C.b.c5(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.y(t).i("n<1>"),r=B.bu(new B.n(t,new A.bUX(),s),s.i("u.E"))
t=r.p9(D.exT)
if(!t.gaE(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.b.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.ds(e,new A.bUY(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.de(f).a
w=B.a0(new B.n(t,new A.bUZ(),B.y(t).i("n<1>")))
t=B.aA(J.bH(e,new A.bV_()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
d3N(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.b.c5(B.C(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.at(w,new A.bUU(),B.y(w).i("at<1,i>")).ny(0,new A.bUV())
w=B.w(w,w.$ti.i("u.E"))
return w},
d3M(d,e){var w=A.d3N(e)
return w.length>1&&C.c.aM(w,new A.bUT(d))},
dYI(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.n6
d.n6=""
if(p.length!==0){w=C.b.F(C.b.F(C.b.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.cVS()
if(v.b.test(h)){d.bk=d.aY=d.bg=""
return e.aT(f,"delete "+w,i)}u=C.b.F(h,$.dxS(),"were ")
v=$.dxe()
if(v.b.test(u)){v=$.cVV()
v=!v.b.test(p)}else v=!1
if(v){d.bk=d.aY=d.bg=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aT(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a1E()
if(v.b.test(h)&&A.d3M(g,p))d.bP=p+" "+h}if(g.length>1&&A.d3M(g,h)){d.n6=C.b.W(h)
return new B.H(f,C.j,B.I(x.a))}if(g.length<2)t=q
else{v=$.dyA()
s=$.cLM().p(h)
s=s==null?q:s.b[1]
t=v.p(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.cVV().p(h)
if(r!=null){d.n6="the "+B.e(r.b[1])
return q}if(!v){v=$.dyP()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.n6=v
return new B.H(f,C.j,B.I(x.a))},
dYN(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dy0().p(g)
if(o!=null){w=o.b[2]
d.n7=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a_(f);v.k();)w.push(v.gu().aS())
d.p6=w
return p}u=d.n7
if(u.length===0)return p
d.n7=C.n
t=$.dyy().p(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).p(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qI("move 1 to "+B.e(v[1]))!=null&&e.qI("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.n7=B.c([w,r,v,"fixed"],x.s)
return A.cQg(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a1E()
v=!v.b.test(g)&&e.qI("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.w(u,x.N)
w[q]=C.b.W(g)
w[3]="fixed"
d.n7=w
if(q===1||u[0].length===0)return new B.H(f,C.j,B.I(x.a))
return A.cQg(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qI("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.w(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.n7=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cQg(d,e,f,h)},
cQg(d,e,f,g){var w,v,u,t=d.n7,s=B.c([],x.R)
for(w=d.p6,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u)s.push(w[u].aS())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aT(s,C.c.aa(w," "),g).b
if(J.dh(s))return null
d.bk=d.aY=d.bg=""
w=x.a
v=B.w(J.LA(f,d.p6.length),w)
C.c.C(v,s)
return new B.H(v,s,B.I(w))},
dYL(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.ql
d.ql=null
w=Date.now()
w=new A.bUO(new B.ac(w,0,!1))
if(k!=null&&k.a<J.aC(f)){v=J.co(f,k.a)
u=$.cTe().p(C.b.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iu(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.ql=k
d.bk=d.aY=d.bg=""
return new B.H(f,C.j,B.aG([v],x.a))}s=$.cL1()
if(s.b.test(g)){v.bo(k.b)
v.z=null
d.bk=d.aY=d.bg=""
return new B.H(f,C.j,B.aG([v],x.a))}}r=$.dyr().p(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iu(s)}if(t<2||t>60)return null
p=C.b.W(C.b.dg(g,r.b.index,r.gbp(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.LG(e,f,p,h):new B.H(f,C.j,B.I(x.a))
s=o.b
q=J.al(s)
n=o.a
m=q.gaE(s)?J.a1Q(n,q.gG(s)):J.dNI(n,new A.bUN())
if(m<0)return null
v=J.co(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.ql=new B.d(m,l)}d.bk=d.aY=d.bg=""
w=B.bu(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.H(n,s,w)},
dYM(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bUR(a7,a4,a6),a3=a4.qm
a4.qm=!1
if(a3){w=$.dxR().p(a8)
w=w==null?a1:w.b[1]
v=A.iu(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bg.length===0&&a7.c.length!==0){w=$.dy1().p(a8)
w=w==null?a1:w.b[1]
u=A.iu(w==null?"":w)
if(u>1&&a7===J.hD(a6))return a2.$1(u)
a2=$.dym()
if(a2.b.test(a8)){a4.qm=!0
return new B.H(a6,C.j,B.I(x.a))}if(a4.lE===0){a2=$.dxD()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.H(a6,C.j,B.I(x.a))}t=$.dyF().p(a8)
if(t!=null){a4.bP=B.e(t.b[1])+" percent off"
return a1}s=$.dyG().p(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eP(a2)}}if(a2)s=a1
p=a4.lE
a4.lE=0
a2=$.cVI().p(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.ds(a6,new A.bUP(o))){a4.bP="delete "+o
return a1}n=$.dxW().p(a8)
if(n==null)n=s
m=$.dyn().p(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cLN().p(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lE=!a2?-1:1
a4.bk=a4.aY=a4.bg=""
return new B.H(a6,C.j,B.I(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.de(w).a
j=B.a0(new B.n(w,new A.bUQ(),B.y(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a7(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aS()
a7.bo(k?i+h:i-h)
w=a4.bk=a4.aY=a4.bg=""
r=J.a1Q(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.p5=new B.aN(r,i,q+" "+B.e(g)+a2)
return new B.H(a6,C.j,B.aG([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dxV().p(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iu(w)
a2=a2[2]
a2.toString
a2=C.b.ab(a2,"y")?12:1
e=u.c
a7.z=new B.f2(u.a,u.b,e,B.av(B.N(e),B.X(e)+w*a2,B.ak(e)-1,0,0,0,0),u.e)
a4.bk=a4.aY=a4.bg=""
return new B.H(a6,C.j,B.aG([a7],x.a))}a2=$.dya().p(a8)
a2=a2==null?a1:a2.b[1]
d=B.aV(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aT&&d>0&&d<32){w=Date.now()
e=A.cRT(new B.ac(w,0,!1),d)
a7.z=new B.f2(u.a,u.b,e,a2,!0)
a4.bk=a4.aY=a4.bg=""
return new B.H(a6,C.j,B.aG([a7],x.a))}a0=$.dyq().p(a8)
if(a0!=null)a4.bP="until "+B.e(a0.b[1])
return a1},
DL(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cQs){w=$.dzp()
if(!w.b.test(d)){w=$.aw2()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b5(0,d).gt(0)<2)){k=$.cW2()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dzq().p(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.DL(C.b.a5(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.C(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.C(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.C(k,w,"5")
s=$.dzu().p(t)
r=$.dzt().p(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.d42(q)){k=$.aw2()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.DL(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.d42(q)){k=$.aw2()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.DL(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dzr()
t=C.b.v(t,k,new A.c2X())
p=$.dzn().p(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.p(d)
if(o!=null&&B.b(m,!1,!1).b5(0,d).gt(0)===1){l=o.b
return C.b.dg(d,l.index,o.gbp(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ao(t,$.dzw(),new A.c2Y(l),n)+" "
u=new A.c1Y(k,k).aGt()
return u==null?n:u+l.a},
dZj(d,e){var w,v=$.cW2()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.DL(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dzk()
if(v.b.test(e)){v=$.dzv()
return v.b.test(d)}v=$.dzo()
w=!1
if(v.b.test(d))if(A.DL(d)==null)if(A.DL(e)==null){v=$.dzm()
v=!v.b.test(e)&&A.dF(A.de(e).a).length===0}else v=w
else v=w
else v=w
return v},
d42(d){var w=$.aw2()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dF(A.de(d).a).length!==0}else w=!1
return w},
aFV(){var w=x.s,v=x.R
return new A.NO(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.n,B.c([],v),B.c([],v),D.Nn,B.c([],w),B.c([],v),B.c([],v),C.j,F.po,C.j,C.n,C.n)},
dQT(d){return C.c.aM(d,new A.aFX())},
cNo(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lt()
if(h.b.test(e))return C.n
w=A.de(e).a
v=A.dF(w)
h=v.length
if(h<2||h>5)return C.n
for(u=0,t=0;t<v.length;v.length===h||(0,B.q)(v),++t){s=v[t]
for(r=s.a,q=C.c.aZ(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.q)(q),++o){n=q[o]
if(n.a!==D.bS){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.n}u=r+s.b}if(u<w.length)return C.n
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.q)(v),++t){s=v[t]
q=s.a
q=C.c.aZ(w,q,q+s.b)
h.push(new B.at(q,new A.aG7(),B.y(q).i("at<1,i>")).aa(0," "))}r=B.I(x.T)
for(q=B.bk(h,0,x.N),p=J.a_(q.a),q=q.b,m=new B.bW(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a2(B.aX())
k=d.cQ(l.b)
r.D(0,k==null?B.a0(v[l.a].e.a):k)}j=new B.n(v,new A.aG8(),B.y(v).i("n<1>")).gt(0)
i=w.length>C.c.cv(v,0,new A.aG9(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.n},
cZt(d){var w=A.de(d).a,v=A.FD(A.dF(w),w)
return $.dQU.j(0,v==null?null:B.a0(v.e.a))},
dQV(d,e,f){var w,v,u,t=null,s=$.daF().p(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eP(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qI(v)!=null)return t
w=w[1]
w.toString
u=B.aA(d.aT(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
NP(d,e){var w=d.c
return w.length>1&&C.b.j(e.toLowerCase(),w.toLowerCase())},
AA(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gbZ()
v=e.z
if(w==(v==null?u:v.gbZ())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.p(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.N(w)===B.N(v))if(B.X(w)===B.X(v))if(B.ak(w)===B.ak(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
dQW(d,e){var w,v=B.aA(e)
if(v==null||A.ctu(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
cZs(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aT(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.cTf()
q=!q.b.test(p)&&A.dF(A.de(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.da3().p(g)
u=u==null?null:u.b[1]
o=B.aV(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bk(w,0,x.a),r=J.a_(u.a),u=u.b,q=new B.bW(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a2(B.aX())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lt()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.b.b5(j,n).gt(0)===1}if(m)t+=3}if(J.dh(e.b)){w=e.c
w=w.ga2(w)&&C.c.B(A.de(f).a,new A.aFW())}else w=!1
if(w)++t
return A.ctu(g)?t+1:t},
e6F(d){var w=A.de(d)
A.a0X(w,new B.ac(Date.now(),0,!1),!1)
if(!C.c.B(w.a,new A.ctE()))return!0
return A.ctu(d)},
ctu(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.b.W(B.C(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
e6A(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
e6E(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).p(d)
return w==null?null:w.b[1]},
e6B(d){var w=$.cT9()
return w.b.test(d)},
e6D(d){var w=$.pC(),v=!0
if(!w.b.test(d)){w=$.cTg().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
e6C(d){var w=$.cT6()
if(!w.b.test(d)){w=$.cT7()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bQn:function bQn(){},
bTm:function bTm(d){this.a=d},
bT4:function bT4(d){this.a=d},
bUg:function bUg(){},
bUf:function bUf(d){this.a=d},
bUe:function bUe(){},
bTn:function bTn(){},
bTo:function bTo(){},
bTp:function bTp(){},
bTq:function bTq(){},
bTr:function bTr(){},
bTs:function bTs(){},
bTD:function bTD(){},
bTO:function bTO(){},
bTZ:function bTZ(){},
bU9:function bU9(){},
bUa:function bUa(){},
bUb:function bUb(){},
bUc:function bUc(){},
bUd:function bUd(){},
bTt:function bTt(){},
bTu:function bTu(){},
bTv:function bTv(){},
bTw:function bTw(){},
bTx:function bTx(){},
bTy:function bTy(){},
bTz:function bTz(){},
bTA:function bTA(){},
bTB:function bTB(){},
bTC:function bTC(){},
bTE:function bTE(){},
bTF:function bTF(){},
bTG:function bTG(){},
bTH:function bTH(){},
bTI:function bTI(){},
bTJ:function bTJ(){},
bTK:function bTK(){},
bTL:function bTL(){},
bTM:function bTM(){},
bTN:function bTN(){},
bTP:function bTP(){},
bTQ:function bTQ(){},
bTR:function bTR(){},
bTS:function bTS(){},
bTT:function bTT(){},
bTU:function bTU(){},
bTV:function bTV(){},
bTW:function bTW(){},
bTX:function bTX(){},
bTY:function bTY(){},
bU_:function bU_(){},
bU0:function bU0(){},
bU1:function bU1(){},
bU2:function bU2(){},
bU3:function bU3(){},
bU4:function bU4(){},
bU5:function bU5(){},
bU6:function bU6(){},
bU7:function bU7(){},
bU8:function bU8(){},
bTl:function bTl(){},
bTk:function bTk(d){this.a=d},
bT5:function bT5(){},
bTj:function bTj(d,e){this.a=d
this.b=e},
bT6:function bT6(){},
bT7:function bT7(d){this.a=d},
bT9:function bT9(){},
bTa:function bTa(d){this.a=d},
bTb:function bTb(d){this.a=d},
bTc:function bTc(d){this.a=d},
bTh:function bTh(d){this.a=d},
bTi:function bTi(d){this.a=d},
bTd:function bTd(d){this.a=d},
bTe:function bTe(){},
bTf:function bTf(){},
bTg:function bTg(d){this.a=d},
bT8:function bT8(){},
bUW:function bUW(d){this.a=d},
bV4:function bV4(d){this.a=d},
bV5:function bV5(){},
bV6:function bV6(){},
bUl:function bUl(){},
bUH:function bUH(){},
bUo:function bUo(){},
bUp:function bUp(d){this.a=d},
bUq:function bUq(){},
bUz:function bUz(d){this.a=d},
bUm:function bUm(d){this.a=d},
bUn:function bUn(d,e){this.a=d
this.b=e},
bUA:function bUA(d){this.a=d},
bUB:function bUB(){},
bUC:function bUC(d){this.a=d},
bUD:function bUD(){},
bUE:function bUE(){},
bUF:function bUF(d){this.a=d},
bUI:function bUI(){},
bUG:function bUG(d,e){this.a=d
this.b=e},
bUr:function bUr(){},
bUs:function bUs(d){this.a=d},
bUt:function bUt(d){this.a=d},
bUu:function bUu(){},
bUv:function bUv(){},
bUw:function bUw(d){this.a=d},
bUx:function bUx(d){this.a=d},
bUy:function bUy(d){this.a=d},
bV9:function bV9(d){this.a=d},
bVa:function bVa(d){this.a=d},
bV7:function bV7(d){this.a=d},
bV8:function bV8(){},
bV0:function bV0(){},
bV1:function bV1(){},
bV2:function bV2(){},
bV3:function bV3(){},
bUJ:function bUJ(d,e){this.a=d
this.b=e},
bUK:function bUK(d){this.a=d},
bUL:function bUL(){},
bUM:function bUM(d){this.a=d},
bUX:function bUX(){},
bUY:function bUY(d){this.a=d},
bUZ:function bUZ(){},
bV_:function bV_(){},
bUU:function bUU(){},
bUV:function bUV(){},
bUT:function bUT(d){this.a=d},
bUS:function bUS(d){this.a=d},
bUO:function bUO(d){this.a=d},
bUN:function bUN(){},
bUR:function bUR(d,e,f){this.a=d
this.b=e
this.c=f},
bUP:function bUP(d){this.a=d},
bUQ:function bUQ(){},
c1Y:function c1Y(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c2X:function c2X(){},
c2Y:function c2Y(d){this.a=d},
c2_:function c2_(d){this.a=d},
c20:function c20(d){this.a=d},
c21:function c21(d){this.a=d},
c2c:function c2c(d){this.a=d},
c2n:function c2n(d){this.a=d},
c2y:function c2y(d){this.a=d},
c2J:function c2J(d){this.a=d},
c2S:function c2S(d){this.a=d},
c2T:function c2T(d){this.a=d},
c2U:function c2U(d){this.a=d},
c2V:function c2V(d){this.a=d},
c22:function c22(){},
c23:function c23(d){this.a=d},
c24:function c24(d){this.a=d},
c25:function c25(d){this.a=d},
c26:function c26(d){this.a=d},
c27:function c27(d){this.a=d},
c28:function c28(d){this.a=d},
c29:function c29(d){this.a=d},
c2a:function c2a(d){this.a=d},
c2b:function c2b(d){this.a=d},
c2d:function c2d(d){this.a=d},
c2e:function c2e(d){this.a=d},
c2f:function c2f(d){this.a=d},
c2g:function c2g(d){this.a=d},
c2h:function c2h(d){this.a=d},
c2i:function c2i(d,e){this.a=d
this.b=e},
c2j:function c2j(){},
c2k:function c2k(d){this.a=d},
c2l:function c2l(d){this.a=d},
c2m:function c2m(d){this.a=d},
c2o:function c2o(d){this.a=d},
c2p:function c2p(){},
c2q:function c2q(){},
c2r:function c2r(){},
c2s:function c2s(d){this.a=d},
c2t:function c2t(){},
c2u:function c2u(d){this.a=d},
c2v:function c2v(d){this.a=d},
c2w:function c2w(d){this.a=d},
c2x:function c2x(d){this.a=d},
c2z:function c2z(d){this.a=d},
c2A:function c2A(d){this.a=d},
c2B:function c2B(d){this.a=d},
c2C:function c2C(d){this.a=d},
c2D:function c2D(d){this.a=d},
c2E:function c2E(d){this.a=d},
c1Z:function c1Z(){},
c2F:function c2F(d){this.a=d},
c2G:function c2G(d){this.a=d},
c2H:function c2H(d){this.a=d},
c2I:function c2I(d){this.a=d},
c2K:function c2K(d){this.a=d},
c2L:function c2L(d){this.a=d},
c2M:function c2M(d){this.a=d},
c2N:function c2N(d){this.a=d},
c2O:function c2O(d){this.a=d},
c2P:function c2P(d){this.a=d},
c2Q:function c2Q(){},
c2R:function c2R(){},
c2W:function c2W(d){this.a=d},
NO:function NO(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.bg=""
_.ju=null
_.fn=!1
_.e7=d
_.e6=""
_.eL=!1
_.hH=null
_.hI=0
_.js=_.ht=!1
_.aY=""
_.dB=e
_.cX=f
_.bk=""
_.d5=g
_.eM=_.er=_.dP=""
_.eV=h
_.i1=null
_.j5=""
_.jt=i
_.lD=_.p5=_.kd=null
_.fz=j
_.n5=!1
_.ke=null
_.n6=""
_.n7=k
_.p6=l
_.ql=null
_.qm=!1
_.qn=""
_.mp=m
_.iS=!1
_.o5=""
_.n8=!1
_.lE=0
_.dS=!1
_.o6=""
_.kD=-1
_.lF=n
_.lg=""
_.qo=-1
_.vd=null
_.t9=!1
_.qp=0
_.ta=""
_.ve=-1
_.mq=!1
_.bO=_.ei=_.kE=""
_.e_=!1
_.bP=""
_.n9=!1
_.i2=null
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
_.aD=_.aw=""
_.J=0
_.a9=""
_.ae=!1
_.av=0
_.ao=_.aj=_.ai=null
_.aP=!1
_.b0=null
_.br=_.aK=_.aU=""
_.cG=!1
_.bm=_.b6=_.cK=_.cT=""
_.cB=!1
_.eA=_.dC=_.b1=_.dc=_.ds=_.cr=""
_.dt=!1
_.O=_.ec=""
_.a6=_.M=_.dD=!1
_.bn=_.by=_.X=""
_.bV=null
_.dj=""
_.fJ=!1
_.hu=_.dT=""
_.eW=null
_.ed=""
_.eB=!1
_.hV=""
_.dd=null
_.jI=""
_.hc=u
_.fA=v
_.fc=""},
aFX:function aFX(){},
aG7:function aG7(){},
aG8:function aG8(){},
aG9:function aG9(){},
aGU:function aGU(){},
aGV:function aGV(){},
aGW:function aGW(d){this.a=d},
aGw:function aGw(){},
aGx:function aGx(d){this.a=d},
aGz:function aGz(d){this.a=d},
aGA:function aGA(d){this.a=d},
aGy:function aGy(d){this.a=d},
aGB:function aGB(d){this.a=d},
aGa:function aGa(d){this.a=d},
aGb:function aGb(d){this.a=d},
aGc:function aGc(){},
aGd:function aGd(){},
aGe:function aGe(){},
aGD:function aGD(d,e){this.a=d
this.b=e},
aGQ:function aGQ(d,e){this.a=d
this.b=e},
aGE:function aGE(){},
aGF:function aGF(){},
aGR:function aGR(){},
aGS:function aGS(){},
aGT:function aGT(){},
aGI:function aGI(d){this.a=d},
aGJ:function aGJ(d){this.a=d},
aGK:function aGK(){},
aGL:function aGL(d){this.a=d},
aGM:function aGM(){},
aGC:function aGC(d){this.a=d},
aGN:function aGN(){},
aGO:function aGO(){},
aGP:function aGP(d){this.a=d},
aGG:function aGG(d){this.a=d},
aGH:function aGH(d){this.a=d},
aFY:function aFY(d){this.a=d},
aFZ:function aFZ(d){this.a=d},
aG_:function aG_(d){this.a=d},
aG0:function aG0(){},
aG1:function aG1(){},
aG2:function aG2(){},
aG3:function aG3(){},
aG4:function aG4(){},
aG5:function aG5(d){this.a=d},
aG6:function aG6(d){this.a=d},
aFW:function aFW(){},
aGg:function aGg(){},
aGh:function aGh(){},
aGi:function aGi(){},
aGo:function aGo(){},
aGp:function aGp(){},
aGq:function aGq(){},
aGr:function aGr(){},
aGs:function aGs(){},
aGf:function aGf(d){this.a=d},
aGt:function aGt(){},
aGu:function aGu(){},
aGv:function aGv(d){this.a=d},
aGj:function aGj(){},
aGk:function aGk(){},
aGl:function aGl(){},
aGm:function aGm(){},
aGn:function aGn(){},
ctE:function ctE(){},
oz(d,e){return new A.bt(D.ai,d,e,0,null,!1,!1,0,null,!1,null,!1)},
e4b(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cqd(j,d)
j.b=!1
v=new A.cqc(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fn.ac(u)||D.yL.ac(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fn.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fn.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fn.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fn.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fn.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fn.h(0,d[p]))
p=n}if(o.length>=3)return new B.ay([p-e,0,B.ap(o,null),!1])}m=j.a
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
de(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.d7u(B.C(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.C(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.C(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.C(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.C(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.C(a2,w," ")
u=C.b.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dMN().aL(0,new A.ctI(a1))
t=B.c([],x.U)
for(a2=$.dI_().b5(0,a1.a),a2=new B.dC(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.b.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oz("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oz(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.C(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.C(p,q,".")}i=B.cA(j)
if(m==="k")t.push(new A.bt(D.Y,o,"",C.h.a7(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bt(D.Y,o,"",C.h.a7(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.em(j,".",0)||k)t.push(new A.bt(D.Y,o,"",C.h.a7(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oz(o,"long_number"))
else{h=B.ap(j,a0)
t.push(new A.bt(D.Y,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bt(D.bS,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.c.aM(f,new A.ctJ()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.q)(f),++e){d=f[e]
t.push(A.oz(d,d))}else t.push(A.oz(o,g))}return new A.pS(A.e53(A.e59(t)))},
e59(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ai){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aA(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.crr(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aA(e)
s=s==null?f:s.a===D.Y
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bt(D.Y,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.ai))break
q.push(d[p].c);++p}o=A.e4b(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a1I()
if(!t.b.test(j)){t=$.cLS()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.c.aa(t," ")
e.push(l==null?new A.bt(D.Y,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bt(D.Y,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
e53(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.crc(a2),a1=new A.crl(a2)
for(w=B.y(a2),v=w.c,w=w.i("cc<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.ai
q=!1
if(r){p=$.a1I()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.p(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aA(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bt(D.Y,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a1I()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.p(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aA(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.p(a0.$1(u+1),"of")?2:1
d.push(new A.bt(D.Y,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.Y){d.push(t)
continue}else{s=$.a1I()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cMp(a0.$1(n),"pound"))if(J.p(a0.$1(u+2),"of"))if(!B.em(t.b,"\xa3",0)){s=u+3
r=new B.cc(a2,s,e,w)
r.e3(a2,s,e,v)
r=r.B(0,new A.crb())
s=r}if(s){u=n
continue}t=new A.bt(D.Y,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cLS()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bt(D.Y,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cLS()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.e2J(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.p(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.p(a0.$1(u-1),"not")){p=!1
if(t.a===D.Y){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a1I()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.e4p(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.ai){p=$.iM().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bt(D.Y,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
e4p(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bS))break
if(d[v].a===D.Y)return!0;++v}return!1},
e2J(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.Y||u===D.bS)return!1
if(u===D.ai){v=$.iM().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
rN:function rN(d,e){this.a=d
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
pS:function pS(d){this.a=d},
aDu:function aDu(){},
aDs:function aDs(d){this.a=d},
aDt:function aDt(){},
cqd:function cqd(d,e){this.a=d
this.b=e},
cqc:function cqc(d,e,f){this.a=d
this.b=e
this.c=f},
ctI:function ctI(d){this.a=d},
ctJ:function ctJ(){},
crr:function crr(d){this.a=d},
crc:function crc(d){this.a=d},
crl:function crl(d){this.a=d},
crb:function crb(){},
oA:function oA(d,e,f){this.a=d
this.b=e
this.c=f},
ctG:function ctG(){},
ctH:function ctH(d){this.a=d},
ctF:function ctF(d){this.a=d},
cty:function cty(){},
e9Y(d){return $.d7t=d},
e6G(d){return d instanceof A.NO&&d.bg.length!==0}},D,E,F,G,I,H,K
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
A.pU.prototype={}
A.Do.prototype={}
A.aEy.prototype={
gDO(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.q)(v),++t){s=v[t]
r=s.b
r=B.C(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.b.c5(C.b.W(B.C(r,q," ")),B.b("\\s+",!0,!1))
w.q(0,s.a,new B.at(r,A.d7v(),B.y(r).i("at<1,i>")).aa(0," "))}p.b!==$&&B.aB()
p.b=w
o=w}return o},
gwm(){var w=this.a
return new B.n(w,new A.aEz(),B.y(w).i("n<1>"))},
nh(d){var w,v,u,t,s,r,q,p=this,o=A.x0(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u){t=w[u]
if(p.gDO().h(0,t.a)===o)return t}if(n>=4)for(n=p.gwm(),w=J.a_(n.a),n=new B.cm(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gDO().h(0,s.a).split(" "),v)
if(r.length>1&&C.c.j(r,o)&&!$.iM().j(0,o))return s}for(n=$.zK(),n=new B.dI(n,B.F(n).i("dI<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aEJ(o))){t=p.vt(q.a)
if(t!=null)return t}}return null},
vt(d){var w,v,u,t,s,r=this,q=$.zK().h(0,d)
q.toString
for(w=r.gwm(),v=J.a_(w.a),w=new B.cm(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gDO().h(0,t.a)
s.toString
if(u.B(0,new A.aEK(s)))return t}for(w=r.gwm(),v=J.a_(w.a),w=new B.cm(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aEL(" "+B.e(r.gDO().h(0,t.a))+" ")))return t}for(w=r.gwm(),v=J.a_(w.a),w=new B.cm(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
Gl(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cZj(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.q)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.q)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.C(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.b.W(B.C(l,k," "))
l=B.em(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a_O(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a1=e.gwm(),a2=B.a0(new B.n(a1,new A.aEC(e,a3),a1.$ti.i("n<u.E>")))
if(a2!=null)return new B.d(a2,d)
for(a1=a3.e.a,w=a1.length,v=a3.c,u=0;t=a1.length,u<t;a1.length===w||(0,B.q)(a1),++u){s=a1[u]
r=e.vt(s)
if(r!=null)return new B.d(r,s==="fuel"&&C.c.gE(a1)!=="fuel"?"Car":d)
q=$.dD1().h(0,s)
if(q==null)continue
for(t=q.length,p=d,o=0;o<q.length;q.length===t||(0,B.q)(q),++o){n=q[o]
for(m=e.gwm(),l=J.a_(m.a),m=new B.cm(l,m.b),k=n.c.b,j=n.b;m.k();){i=l.gu()
h=i.b
h=B.C(h.toLowerCase(),"&","and")
g=B.b(a0,!0,!1)
h=C.b.W(B.C(h,g," "))
if(!j.b.test(h))continue
if(k.test(v))return new B.d(i,d)
if(p==null)p=new B.d(i,n)}}if(p!=null){f=B.a0(new B.n(q,new A.aED(a3),B.y(q).i("n<1>")))
a1=p.a
w=f==null?d:f.a
return new B.d(a1,w==null?$.zK().h(0,s).a:w)}}if(t===0||!F.a0I.j(0,C.c.gE(a1)))for(a1=e.gwm(),w=J.a_(a1.a),a1=new B.cm(w,a1.b);a1.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
m=v.b
m=B.C(m.toLowerCase(),"&","and")
l=B.b(a0,!0,!1)
m=C.b.W(B.C(m,l," "))
if(t.b.test(m))return new B.d(v,d)}return F.a_F}}
A.aEM.prototype={
Gu(d,e){var w,v,u,t,s,r,q,p,o=B.I(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u)o.D(0,w[u].b)
for(v=J.a_(e),t=B.y(w),s=t.i("n<1>"),t=t.i("ec<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.c.B(d,new A.aER(r)))continue
if(this.aB4(Math.abs(r.a)))continue
q=o.a===1?o.gT(0):B.a0(new B.ec(new B.n(w,new A.aES(r),s),new A.aET(),t))
if(q!=null){p=E.Ed(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aB4(d){var w=!1
if(C.e.S(d,100)===0)if(!C.c.B(this.b,new A.aEO(d))){w=B.b("(?<!\\d)"+C.e.a8(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.apg.prototype={
gqT(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.av(B.N(w),B.X(w),B.ak(w),0,0,0,0)
u.e!==$&&B.aB()
u.e=v
t=v}return t},
gjo(){var w=B.w(this.b,x.a)
C.c.C(w,this.f)
return w},
aWL(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c0p(j),h=new A.c0n(j),g=new A.c0q(),f=new A.c0i(j,new A.c0j(j)),e=j.c,d=$.dzf().p(e)
if(d==null)d=$.dzc().p(e)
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
s=B.w(v.a,e)
C.c.C(s,t)
e=B.w(w,e)
C.c.C(e,t)
return new B.H(s,e,v.c)}d=$.dz0().p(e)
r=B.aA(J.bH(j.b,new A.c0g()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.H(j.gjo(),w,B.I(x.a))}q=new A.c0l()
d=$.dz8().p(e)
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
s=e.p(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.b.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dza().p(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dz3().p(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dz5().p(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.za(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iL()
e=B.w(v.b,x.a)
C.c.C(e,m.b)
return new B.H(m.a,e,v.c)}d=$.dz9().p(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dz2().p(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.giV().vt("gifts")
e=v.b
w=J.al(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).p(e)
if(d!=null){e=new A.c0m(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.al(k)
if(e.gt(k)>1&&J.aC(m)>=e.gt(k)&&B.bk(k,0,x.N).aM(0,new A.c0h(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b47(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aWL()
if(m!=null)return m
w=n.c
v=$.dzd().p(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.za(w,n.b,t,s).iL()
q=A.za(w,r.a,"make it "+B.e(u[2]),s).iL()
s=r.b
u=x.a
w=B.w(s,u)
C.c.C(w,q.b)
u=B.bu(r.c,u)
u.C(0,q.c)
return new B.H(q.a,w,u.dv(J.dNT(s)))}p=$.dz6().p(w)
if(p==null)return null
w=new A.c1b(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.za(n.a,n.b,B.e(u[1])+C.h.ap(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iL()},
b3j(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.w(s.gjo(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.y(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.q)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aA(new B.n(m,new A.c10(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.c.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b4_(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dze().p(n)
if(m==null)return null
w=m.b
v=C.b.N(n,0,w.index)
w=w[1]
w.toString
w=A.de(w).a
u=B.a0(new B.n(w,new A.c11(),B.y(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.f8(u,D.cg)
s=new A.c15()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a_(r);q.k();)w.push(q.gu().aS())
q=o.d
p=A.za(n,w,v,q).iL()
w=p.b
if(J.aC(w)>=2)w=!J.p(s.$1(w),t)&&!J.p(s.$1(p.a),t)
else w=!0
if(w)return null
return A.za(n,r,v,q).iL()},
aNd(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dzb().p(j)
if(i==null||!C.b.j(C.b.N(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.b.v(C.b.v(C.b.F(C.b.a5(j,i.gbp()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c_5()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c_6())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).p(w)
j=B.c([C.b.N(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbp()
j.push(C.b.a5(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.I(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.q)(j),++m){l=new A.apg(o,s,j[m],n,B.c([],u),B.I(t)).iL()
s=l.a
C.c.C(r,l.b)
q.C(0,l.c)}return new B.H(s,r,q.dv(B.e4(r,t)))},
iL(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b47(),j=k==null?l.b4_():k
if(j==null)j=l.aNd()
if(j!=null)return j
k=l.c
w=C.b.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).p(w)
if(v!=null)if(!J.ds(l.b,new A.c1e())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.b.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.l0(B.C(t,s,""))
w=C.b.N(w,0,u.index)}r=A.de(C.b.v(C.b.F(B.ao(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c1f(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c1g()))
if(A.dY0(l,r))return new B.H(l.gjo(),l.f,l.r)
A.dY3(l,r)
l.aPw(r)
if(!l.aBn(r))l.a7e(r.a)
if(l.w!=null){u=l.f
q=B.aA(u)
if(q==null)q=B.aA(J.bH(l.b,new A.c1h()))
if(q!=null){if(!C.c.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aT(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.c.B(p,new A.c1i(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.q)(p),++m){q=p[m]
q.fy=k
q.Oj()}if(n!==0){l.b3j()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.H(l.gjo(),p,o)},
aBn(d){var w,v,u,t,s,r,q,p,o,n,m=J.bH(this.b,new A.bYX()),l=B.w(m,m.$ti.i("u.E"))
m=d.a
w=B.y(m).i("n<1>")
v=B.w(new B.n(m,new A.bYY(),w),w.i("u.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gbZ()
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
if(n.length!==0)r.push(A.oz(n,n))}s=Math.abs(this.f8(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aPw(d){var w,v,u,t,s,r,q,p=this
d.bQ(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c_f())
d.bQ(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c_g())
d.bQ(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c_h())
d.bQ(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c_j(d))
A.a0X(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.Y){s=u[w+1]
if(s.a===D.ai){t=$.iM().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.y(u)
r=s.c
s=s.i("cc<1>")
q=new B.cc(u,0,t,s)
q.e3(u,0,t,r)
q=B.w(q,v)
q.push(D.EP)
s=new B.cc(u,t,null,s)
s.e3(u,t,null,r)
C.c.C(q,s)
d.a=q}}d.bQ(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c_k())
if(A.dF(d.a).length===0)d.bQ(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c_l())
d.bQ(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c_m(d))
p.aVG(d)
p.aQB(d)
p.a.Gv(d)
p.aQS(d)
p.aHD(d)},
aQS(d){var w,v,u,t=B.I(x.N)
for(w=J.a_(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.KO(v))}for(w=A.ut(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u)t.D(0,w[u].c)
d.bQ(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c_N(this,t,d))},
aVG(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bQ(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c0b(this))
d.bQ(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c0c())
d.bQ(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c0d(this))
w=d.a
v=B.I(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.Y)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.Y){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.Y}}else s=!0}if(s){o=q.a===D.Y?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.ai||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.ai)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.Y){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.iM().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.Y||v.j(0,m))&&w[m].a!==D.bS
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.Y||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.c.B(C.c.aZ(w,r,Math.min(m,u+4)),new A.c0e())||C.c.B(A.dF(C.c.aZ(w,r,m)),new A.c0f())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.ai){s=$.iM()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.dZc(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aQB(d){var w,v,u=B.aA(J.bH(this.b,new A.c_y()))
if(u!=null&&u.at&&u.y!=null)d.bQ(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c_z())
if(!C.b.j(d.gbZ(),"categor"))return
d.bQ(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c_A())
w=new A.c_H()
v=new A.c_w(d,new A.c_u(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bQ(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c_B(w))
d.bQ(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c_C())
d.bQ(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c_D())},
aHD(d){d.bQ(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.bZY())
d.bQ(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.bZZ())
d.bQ(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c__())
d.bQ(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c_0())},
a7e(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aG([0],x.S),a9=B.I(x.N)
for(w=a6.b,v=J.aT(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.KO(t))}for(u=a9.$ti,t=u.i("iJ<1>"),u=u.c,s=B.y(b0),r=s.c,s=s.i("cc<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fg)a8.D(0,q)
if(o===D.bS&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.c.aZ(b0,a8.ev(0,I.jv),q)
k=A.ut(l)
if(!(C.c.B(k,new A.bZe(a9))&&C.c.aM(l,new A.bZf())&&C.c.aM(k,new A.bZg(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.ai)if(o===D.Y){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cc(b0,q,a7,s)
n.e3(b0,q,a7,r)
n=n.fF(0,9)
j=new B.at(n,new A.bZr(),n.$ti.i("at<aL.E,i>")).aa(0," ")+" "
n=$.dz7()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fg){h=!1
if(i===D.Y)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.iJ(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.eX(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.ai){o=$.iM().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.w(a8,a8.$ti.c)
C.c.h5(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.c.aZ(b0,n,d<o?f[d]:b0.length)
o=B.a0(a0)
a1=(o==null?a7:o.a)===D.fg?C.c.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.q)(a0),++a2){p=a0[a2]
if(p.a!==D.fg)o.push(p)}a3=a6.aUm(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.c.aM(a3,new A.bZs())&&!C.c.B(o,new A.bZt())){a4=a6.a9c(e)
if(a4.length===0)a5=a7
else{n=B.w(w,s)
C.c.C(n,t)
n=B.w(n,s)
C.c.C(n,a4)
a5=new A.yO(a6,n,o,a1,!0).iL()}if(a5!=null){o=B.w(a4,s)
C.c.C(o,a5.b)
C.c.C(t,o)
e=B.c([],a9)
continue}}if(A.dF(a3).length===0){n=B.w(w,s)
C.c.C(n,t)
if(n.length===0)a5=a7
else{n=B.w(w,s)
C.c.C(n,t)
a5=new A.yO(a6,n,o,a1,a6.y).iL()}if(a5!=null){C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gba(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.ut(o).length!==0||C.c.B(o,new A.bZu())){n=B.y(a3).i("n<1>")
m=B.w(C.c.aZ(e,0,e.length-a3.length),u)
C.c.C(m,B.I5(new B.n(a3,new A.bZv(),n),1,n.i("u.E")))
C.c.C(m,new B.n(a3,new A.bZw(o),n))
C.c.C(m,o)
e=m}else{n=B.w(e,u)
C.c.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.a9c(e)
n=B.w(w,s)
C.c.C(n,t)
n=B.w(n,s)
C.c.C(n,a4)
if(n.length!==0){a5=new A.yO(a6,n,o,a1,a6.y).iL()
if(a5!=null){C.c.C(t,a4)
C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gba(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.w(e,u)
if(a1.length!==0)n.push(D.EP)
C.c.C(n,o)
e=n}C.c.C(t,a6.a9d(e,!0))
C.c.cY(t,new A.bZx())},
aUm(d){var w,v,u,t=C.c.hL(d,new A.c_Y())
if(t<0){w=A.ut(d)
return!new B.n(w,new A.c_Z(),B.y(w).i("n<1>")).gH(0).k()&&!C.c.B(d,new A.c0_())?D.cg:d}v=C.c.jM(d,new A.c00(),t)
if(v<0)return D.cg
u=C.c.dA(d,v)
return A.ut(u).length===0?D.cg:u},
a9d(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.q)(d),++u){t=d[u]
if(t.a===D.dP&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.y(d).i("n<1>")
r=B.w(new B.n(d,new A.bZ0(w),v),v.i("u.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.Y)v.push(q)
if(v.length===0)for(v=C.c.gH(r),p=new B.cm(v,new A.bZ1()),o=g.b,n=J.al(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.aYG(r,v)
g.x=null
p=B.y(r).i("vE<1>")
k=B.a0(new B.n(new B.vE(r,new A.bZ2(),p),new A.bZ4(),p.i("n<u.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aGK(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.fr=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.pS(C.c.dA(r,C.c.gG(v))).gbZ()
v=p.b.test(v)}else v=!1
if(v)s.push(C.c.gG(s).aS())
g.aZw(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.q)(w),++u){h=w[u]
if(h.b.length!==0&&C.c.B(o.giV().a,new A.bZ5(h)))continue
s.push(E.b8p(A.cQo(h),p))}return s},
a9c(d){return this.a9d(d,!1)},
aZw(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.pS(d).gbZ()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.y(d).i("n<1>")
u=B.aA(new B.n(d,new A.c0D(),v))
t=B.aA(new B.n(d,new A.c0E(),v))
s=t==null?null:t.z
v=B.aA(new B.n(d,new A.c0F(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.q)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.YM(r,0)}if(q){l=u.w
m.d=l===0?o:B.av(B.N(o),B.X(o),B.ak(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
aYG(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c0u()
v=new A.c0r(new A.c0s(A.dF(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.c.aZ(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.c.aZ(a1,0,a2[0]),C.c.aZ(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.c.dA(i,f),C.c.aZ(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.w(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.c.dA(C.c.gG(s),f),C.c.dA(a1,C.c.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.c.aZ(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Ta(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.FD(A.dF(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.bZc(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
f8(d,e){return this.Ta(d,e,null)},
aGK(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.pS(a9).gbZ(),a7=B.b(" ?[.,]",!0,!1),a8=B.C(a6,a7,"")
a7=B.y(a9)
w=a7.i("n<1>")
v=B.w(new B.n(a9,new A.bZG(),w),w.i("u.E"))
u=B.a0(new B.n(a9,new A.bZH(),w))
a7=a7.i("ec<1,f2>")
t=new B.ec(new B.n(a9,new A.bZI(),w),new A.bZN(),a7)
s=B.a0(new B.n(t,new A.bZO(),a7.i("n<u.E>")))
if(s==null)s=B.a0(t)
r=B.a0(new B.n(a9,new A.bZP(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.YM(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.b.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b1R(a9,b0,a8)
if(m!=null){a7=new E.aJ(a4.Ta(b0,D.cg,300),a5,"",q,a4.U6(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.oU(v)
k=l.a
j=l.b
i=l.c
h=A.dF(v)
g=A.FD(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aNV(a8,g)
n=a5
if(f){if(!J.p(g==null?a5:B.a0(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bN){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Ta(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.giV().vt("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).p(a8)
if(d!=null){o=o.a
a0=B.a0(new B.n(o,new A.bZQ(d),B.y(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aJ(o,a1,j,q,a4.U6(a9),a5,a5,a5,!1,!1,a4.aUk(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.c.B(a9,new A.bZR()))a2.z=null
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
a2.c=b1.c}if(r!=null)a4.Y6(a2,r)
if(C.b.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
YM(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.av(B.N(w),B.X(w),B.ak(w)-e,12,0,0,0)}return w},
U6(d){var w=B.y(d)
w=new B.ec(new B.n(d,new A.c0J(),w.i("n<1>")),new A.c0K(),w.i("ec<1,i>")).aa(0," ")
return B.C(w,"_"," ")},
Y6(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.giV().nh(w)
if(v!=null)d.fu(v.a)
else{d.b=null
d.y=A.cQo(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aNV(d,e){var w,v,u,t=$.dMO()
if(t.b.test(d))return!1
t=e==null
if(J.p(t?null:B.a0(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dML()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.C(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1).p(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.L2(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dh(this.b)&&this.f.length===0},
aUk(d,e,f){var w=B.aA(new B.n(d,new A.c_W(),B.y(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b1R(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.q)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga0T().a
v=a3.gb5Y()
r=v==null?d:v.a
v=new A.c0X(a6,w,new A.c0W(a6))
t=new A.c0Z(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.y(a4).i("n<1>")
v=B.w(new B.n(a4,new A.c0L(),v),v.i("u.E"))
o=A.FD(A.dF(v),a4)
n=!1
if(o!=null)if(!D.eyc.j(0,B.a0(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dz4()
l=!0
if(!v.b.test(a6)){v=$.cW1()
if(!v.b.test(a6)){v=$.cW0()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.c.jv(w,new A.c0M(q)).a)
if(a2.a!=null)return new B.d(C.c.jv(w,new A.c0N(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dzg()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a0(new B.n(w,new A.c0O(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.cW0().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a0(new B.n(w,new A.c0P(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.cW1()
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
return d}w=$.dz1()
if(w.b.test(a6)&&A.ut(a4).length<3){i=a3.gRw()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kk.prototype={}
A.yO.prototype={
gvw(){var w,v,u=this,t=u.f
if(t===$){w=J.bH(u.b,new A.bBM())
v=B.w(w,w.$ti.i("u.E"))
u.f!==$&&B.aB()
u.f=v
t=v}return t},
rv(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvw()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).p(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.w(e,x.a)
C.c.cC(t,new A.bB9())
A:{if("first"===u){t=C.c.gE(e)
break A}if("second"===u){t=B.uR(e,1)
break A}if("third"===u){t=B.uR(e,2)
break A}if("fourth"===u){t=B.uR(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.c.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.c.gG(t)
break A}t=C.c.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.b.bM(r," two")){s=s
s.toString
s=C.b.bM(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.y(e).c
q=u==="first"?B.bh(e,0,B.d2(2,"count",x.S),t).dH(0):B.bh(e,e.length-2,f,t).dH(0)}return new B.d(q,C.b.W(C.b.dg(d,v.index,w.gbp()," ref")))}}v=$.aw1()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).p(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aA(new B.n(e,new A.bBa(B.ap(t,f)),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.W(C.b.dg(d,v.index,p.gbp()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aA(new B.n(e,new A.bBb(),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.y(e).i("cP<1>"),e=new B.cP(e,v),e=new B.b2(e,e.gt(0),v.i("b2<aL.E>")),t=this.a.a.a,s=B.y(t).i("n<1>"),v=v.i("aL.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.KO(r)
k=B.w(l,B.F(l).c)
C.c.cC(k,new A.bBc())
j=B.a0(new B.n(t,new A.bBd(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.q)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.eX(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).p(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aN(C.b.bK(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.b.beM(" ref ",3)
o=B.fq(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.c.cC(n,new A.bBe())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.q)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.b.W(B.C(m,v," ")))},
oM(d){var w,v,u,t
for(w=J.aT(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aS()
t.db=null
u.db=t}for(v=J.a_(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.pS(u).gbZ():null}},
iL(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.c.B(b8,new A.bBq()))return b6
w=new A.pS(b8).gbZ()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.C(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.b.F(C.b.F(C.b.W(B.C(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvw()
v=B.y(w).i("n<1>")
t=B.aA(new B.n(w,new A.bBr(),v))
if(t==null)t=B.aA(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bH(b5.b,new A.bBs())
r=B.w(b8,b8.$ti.i("u.E"))
b8=r.length
if(b8===0)return C.b.ab(u,"undo")&&t!=null?b5.uh(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.q)(r),++q){p=r[q]
w=p.db
w.toString
b5.a9e(p,w)}return new A.kk(B.e4(r,B.y(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).p(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.iM().j(0,n)){s=$.aw1()
s=!s.b.test(u)&&b5.Dd(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.oM(B.c([t],x.R))
w=B.y(b8).i("n<1>")
k=B.w(new B.n(b8,new A.bBD(),w),w.i("u.E"))
b8=B.bh(k,k.length-l,b6,B.y(k).c)
j=new A.bt(D.dP,new B.at(b8,new A.bBE(),b8.$ti.i("at<aL.E,i>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cQo(j)
t.Q=!1}else b5.a.Y6(t,j)
return new A.kk(B.aG([t],x.a),C.j)}}i=b5.XM(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.oM(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kk(B.aG([t],x.a),C.j)}s=$.dt1()
g=s.p(u)
f=b5.rv(u)
e=B.aA(new B.n(w,new A.bBF(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.c.B(b8,new A.bBG())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.b.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.y(m).i("n<1>")
a0=B.w(new B.n(m,new A.bBH(e),d),d.i("u.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.oM(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kk(B.e4(a0,B.y(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).p(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).p(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rv(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.w(new B.n(w,new A.bBI(a7),v),v.i("u.E"))
w=$.aw1()
if(w.b.test(u))return b5.uh(a0)
return b5.a6Q(a0,C.b.W(C.b.F(C.b.N(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.w(new B.n(w,new A.bBJ(f),v),v.i("u.E"))
return b5.uh(b8)}v=$.aw1()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uh(w)
if(d)return b5.uh(f.a)
return b5.Dd(C.b.F(u,v,b7)).length===0?b5.uh(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.uh(w)
if(g!=null&&m)return b5.a6Q(w,C.b.W(C.b.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aT(w)
b0=B.aA(v.aV(w,new A.bBK()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.a9e(b0,b8)
b8=B.aG([b0],x.a)
b8.C(0,b5.uh(a0).a)
return new A.kk(b8,C.j)}b1=C.b.ab(a9,"ref")||C.b.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bBt(),B.y(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.C(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.b.W(B.C(b8,s,b7))
b4=b5.aCz(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Dd(B.C(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.c.gG(a0).dy=!0
return new A.kk(B.I(x.a),C.j)}return b6}return b5.aCy(B.c([t],x.R),u,!1)},
a9e(d,e){d.a=e.a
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
uh(d){var w,v,u
this.oM(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kk(B.e4(d,B.y(d).c),C.j)},
Dd(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oz(t,t))}r=A.ut(r)
w=B.y(r).i("n<1>")
r=B.w(new B.n(r,new A.bB8(),w),w.i("u.E"))
return r},
Tc(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.y(t).i("n<1>")
r=s.i("u.E")
q=B.w(new B.n(t,new A.bAN(),s),r)
p=B.aA(new B.n(t,new A.bAO(),s))
o=B.w(new B.n(t,new A.bAP(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a0(o)
n=r==null?e1:r.z}m=C.c.gG(e3).z!=null&&!C.c.B(t,new A.bAZ())?A.e6H(e4,e0.a.gqT()):e1
l=B.aA(new B.n(t,new A.bB_(),s))
k=B.a0(new B.n(t,new A.bB0(),s))
s=m==null
r=s?e4:C.b.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.C(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.C(r,j,e2)
h=C.c.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).p(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.c.B(e3,new A.bB1())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dDo.h(0,f)
if(r==null)r=B.aV(f==null?"":f,e1)
if(r==null){r=B.a0(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.oM(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a7(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kk(B.e4(e3,B.y(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Dd(i).length===0){a1=C.c.gG(e3).aS()
a1.db=null
if(p!=null)a1.oz(p.w,e0.a.d)
return new A.kk(B.I(x.a),B.c([a1],x.R))}a2=e0.Dd(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.c.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.c.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.oM(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.f8(q[a6],e0.ma(t)))
t.a=t.a<0?-s:s}return new A.kk(B.e4(e3,B.y(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.f8(e,e0.ma(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kk(B.I(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.c.gT(a2).c.length>3)if(e4===C.c.gT(a2).c)if(q.length===0)if(A.dF(a2).length===0)if(e0.a.a.giV().nh(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.oM(B.c([h],x.R))
h.c=A.l0(C.c.gT(a2).b)
h.as=h.y=h.b=null
return new A.kk(B.aG([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.q)(t),++d){b5=t[d]
if(b5.a===D.ai)b1.push(b5)}b6=A.dF(b1)
b1=e0.a.a
b4=b1.giV()
b7=B.y(a2).i("at<1,i>")
b8=b4.nh(new B.at(a2,new A.bB2(),b7).aa(0,e2))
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
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.q)(t),++d){b5=t[d]
if(b5.a===D.ai){b0=$.cLK()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.oU(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.c.B(b6,new A.bB3()))b2=b8
else if(b6.length!==0||b4.Gl(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.oM(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.q)(e3),++d)e3[d].as=new B.at(a2,new A.bB4(),b7).aa(0,e2)
return new A.kk(B.e4(e3,B.y(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).p(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zp(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.oM(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.q)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.fr=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f2(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Pz(B.av(2024,1,c7,0,0,0,0),d2.gqT())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eH(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.av(B.N(d3),B.X(d3),B.ak(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Pz(d7,d2.gqT())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.YM(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Y6(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dF(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kk(B.e4(e3,B.y(e3).c),C.j)},
a6Q(d,e,f,g){return this.Tc(d,e,f,g,!1)},
aCz(d,e,f,g){return this.Tc(d,e,f,!1,g)},
aCy(d,e,f){return this.Tc(d,e,f,!1,!1)},
ma(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bN)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oz(u,u))}return t},
XM(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).p(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.y(w).i("n<1>")
u=B.a0(new B.n(w,new A.bBm(),v))
if(u==null||new B.n(w,new A.bBn(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.q)(w),++s){r=w[s]
if(r.a===D.ai)v.push(r)}w=this.a
q=w.f8(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.fr=q
return new A.kk(B.aG([e],x.a),C.j)}p=w.a.oU(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.oM(B.c([e],m))
e.bo(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aJ(l,t,n,e.d,w.U6(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kk(B.aG([e],x.a),B.c([k],m))}}
A.FJ.prototype={
giV(){var w=this.ch
return w===$?this.ch=new A.aEy(this.a):w},
aT(d,e,f){return A.za(this,d,e,f==null?new B.ac(Date.now(),0,!1):f).iL()},
EW(d,e){return this.aT(d,e,null)},
Bn(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.q)(d),++u)w.push(d[u].aS())
w=this.EW(w,e).c
return w.gaE(w)},
eP(d){var w=A.de(d).a
if(C.c.B(w,new A.aFL())||new B.n(w,new A.aFM(),B.y(w).i("n<1>")).gt(0)>=9)return!1
return A.dF(w).length!==0||this.jO(d).a!=null},
cQ(d){return this.jO(d).a},
jO(d){var w=this.oU(A.de(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
v_(d,e){var w=this.giV().nh(d)
w=w==null?null:w.a
return w==null?this.jO(d+" "+e).a:w},
qI(d){var w,v=A.de(d)
this.Gv(v)
w=v.a
w=B.a0(new B.n(w,new A.aFS(),B.y(w).i("n<1>")))
return w==null?null:w.z.a},
gWL(){var w,v=this,u=v.CW
if(u===$){w=new A.aFF(v).$0()
v.CW!==$&&B.aB()
v.CW=w
u=w}return u},
ga0T(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.y(u).i("n<1>")
v=B.a0(new B.n(u,new A.aFN(),w))
w=v==null?B.a0(new B.n(u,new A.aFO(),w)):v
u=w==null?C.c.gE(u):w}return u},
gb5Y(){var w=B.a0(J.bH(this.gWL(),new A.aFH()))
return w==null?null:w.b},
gRw(){var w=B.a0(J.bH(this.gWL(),new A.aFT()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a0(new B.n(w,new A.aFU(),B.y(w).i("n<1>")))}return w},
Gv(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a_(this.gWL());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.eX(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.c.B(q,new A.aFQ(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bQ(r,new A.aFR(v,d))}},
oU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.y(d),h=new B.ec(new B.n(d,new A.aFI(),i.i("n<1>")),new A.aFJ(),i.i("ec<1,i>")).aa(0," "),g=A.FD(A.dF(d),d),f=A.ut(d),e=A.dQQ(f)
i=this.giV()
w=i.Gl(h)
if(w!=null)return new B.aN(w,g==null?e:A.cNn(g,w),j)
for(v=f.length,u=this.a,t=B.y(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.q)(f),++q){p=f[q]
o=B.a0(new B.n(u,new A.aFK(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aN(o,!r||f.length===1?"":A.cNn(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.q)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.em(m," ",0))n=B.em(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.em(m,i,0)}else i=!0
l=i?"":g.d
i=B.C(l,"_"," ")
return new B.aN(o,i.length===0?i:i[0].toUpperCase()+C.b.a5(i,1),j)}}if(s)return new B.aN(j,e,j)
k=i.a_O(g)
o=k.a
return new B.aN(o,A.cNn(g,o),k.b)}}
A.c1Y.prototype={
dm(d,e){var w,v,u=this,t=$.d41.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.d41.q(0,d,t)}w=t.p(u.b)
if(w==null)return!1
e.$1(w)
t=C.b.dg(u.b,w.b.index,w.gbp()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.C(t,v," ");++u.ch
return!0},
aGt(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dm("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2_(e))
if(e.c==null)e.dm("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c20(e))
e.dm("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c21(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dm("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2c(e))
e.dm("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c2n(e))
e.dm("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c2y(e))
e.dm("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c2J(e))
e.dm("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c2S(e))
e.dm("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c2T(e))
e.dm("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c2U(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dm("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c2V(e))
e.dm("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c22())
if(!e.dm("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c23(e)))if(!e.dm("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c24(e)))e.dm("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c25(e))
e.dm("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c26(e))
e.dm("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c27(e))
if(e.f==null)e.dm("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c28(e))
if(e.f!=null)if(!(e.dm("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c29(e))||e.dm("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c2a(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dm("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2b(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dm("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c2d(e))
e.dm("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c2e(e))
e.dm("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c2f(e))
e.dm("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c2g(e))
e.dm("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c2h(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).p(e.b)
if(u!=null){e.dm("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c2i(e,u))
if(e.ax)e.dm("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c2j())}e.dm("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2k(e))
e.dm("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c2l(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dm("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2m(e))
for(t=0;t<3;++t)if(!e.dm("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c2o(e)))break
e.dm("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c2p())
e.dm("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c2q())
e.dm("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c2r())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dm("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c2s(e)))e.dm(a0,new A.c2t())
e.dm("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2u(e))
if(!e.dm("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c2v(e)))if(!e.dm("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c2w(e)))if(!e.dm("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c2x(e)))e.dm("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c2z(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dm("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c2A(e))
if(e.d==null)e.dm("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c2B(e))
e.dm(a1,new A.c2C(e))
e.dm("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c2D(e))
e.dm("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c2E(e))
e.dm("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c2F(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dm(w[s],new A.c2G(e)))break
e.dm("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c2H(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dm("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c2I(e))
if(e.Q){e.dm("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c2K(e))
if(!e.dm("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c2L(e)))if(!e.dm("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c2M(e)))if(!e.dm(a1,new A.c2N(e)))if(!e.dm("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c2O(e)))e.dm("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c2P(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dzs()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dm("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c2Q())
w=B.b(a2,!1,!1).b5(0,e.b)
r=B.w(w,B.F(w).i("u.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.C(w,v," ")
v=$.dzl()
w=B.C(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.C(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.b.W(B.C(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dF(A.de(q).a)
if(p.length===0||new B.n(p,new A.c2R(),B.y(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.n
else{w=B.c([],x.s)
for(v=[C.b.N(e.b,0,C.c.gT(r).b.index),C.b.a5(e.b,C.c.gT(r).gbp())],n=v.length,s=0;s<n;++s){m=B.a0(A.dF(A.de(v[s]).a))
m=m==null?d:B.a0(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c2W(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.c.gT(r).b[0]
n.toString
if(v.b.test(n)){v=C.c.gT(r).b[0]
v.toString
v=C.h.S(A.bC(C.b.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.c.gT(r).b[0]
v.toString
v=A.bC(C.b.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.c.gT(r).b[0]
v.toString
v=w.$1(A.bC(C.b.F(v,B.b(a3,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b5(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.b.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.ap(h,2)}}
A.NO.prototype={
aXq(d,e,f,g){var w,v,u,t,s,r=null,q=B.aA(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.daq().p(f)
p=!0
if(w!=null)if(A.cZt(q.c)){p=w.b[2]
p.toString
p=A.cZt(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aT(e,v,g)
v=u.a
t=B.aA(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.KB(d,v,p,g)
p=B.bu(u.c,x.a)
p.C(0,s.c)
return new B.H(s.a,s.b,p)},
b25(d,e,f){var w,v,u,t,s,r,q=this
if(q.dB.length===0){w=$.lt()
v=q.aY
w=w.b.test(v)||J.aC(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.de(q.aY).a
t=A.de(f).a
w=!0
if(C.c.B(A.dF(u),new A.aGU()))if(C.c.B(A.dF(t),new A.aGV())){w=B.w(u,x.F)
C.c.C(w,t)
w=C.c.B(A.dF(w),new A.aGW(u))}if(w)return!1
s=d.eP(q.aY)?d.cQ(q.aY):null
r=J.u0(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eI(){var w=this,v=A.aFV()
v.Je(w)
v.dP=w.dP
v.eV=w.eV
v.i1=w.i1
v.j5=w.j5
v.jt=w.jt
v.kd=w.kd
return v},
Je(d){var w,v,u,t,s=this
s.bg=d.bg
s.ju=d.ju
s.fn=d.fn
s.ht=d.ht
s.p5=d.p5
s.lD=d.lD
w=B.w(d.fz,x.S)
s.fz=w
s.n5=d.n5
s.ke=d.ke
s.n6=d.n6
s.n7=d.n7
s.p6=d.p6
s.ql=d.ql
s.qm=d.qm
s.qn=d.qn
s.mp=d.mp
s.iS=d.iS
s.n8=d.n8
s.lE=d.lE
s.e_=d.e_
s.ei=d.ei
s.bO=d.bO
s.ve=d.ve
s.mq=d.mq
s.kE=d.kE
s.vd=d.vd
s.t9=d.t9
s.ta=d.ta
s.qo=d.qo
s.lg=d.lg
s.lF=d.lF
s.o6=d.o6
s.kD=d.kD
s.dS=d.dS
s.bk=d.bk
w=B.c([],x.R)
for(v=d.d5,u=v.length,t=0;t<v.length;v.length===u||(0,B.q)(v),++t)w.push(v[t].aS())
s.d5=w
w=B.w(d.e7,x.N)
s.e7=w
s.e6=d.e6
s.eL=d.eL
s.hH=d.hH
s.hI=d.hI
s.js=d.js
s.n9=d.n9
s.i2=d.i2
s.aY=d.aY
s.dB=d.dB
s.cX=d.cX
s.eM=d.eM
s.er=d.er
s.qp=d.qp},
ahY(d){var w,v,u,t=this
if(t.kd==null||t.j5.length===0||t.dP.length===0)return!1
w=t.j5+" "+t.dP
if(w.length+d.length>160)return!1
if(A.bUh(w,d))return!0
v=$.lt()
u=t.j5
v=v.b
if(v.test(u)){u=t.dP
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cQh(w,d,t.jt.length===0)},
dw(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.dQF(f),i=x.R,h=B.c([],i)
for(w=J.aT(e),v=w.gH(e);v.k();){u=v.gu()
if(u.e&&u.a!==0)h.push(u)}if(j!=null&&h.length!==0){t=j.a?h:B.c([C.c.gG(h)],i)
for(i=t.length,h=j.b,s=0;s<t.length;t.length===i||(0,B.q)(t),++s){r=t[s]
q=E.Ed(h)
w=r.ch=q.a
if(!q.b)r.f=!0
p=Math.abs(r.a)
if(p<1e4)if(!C.ea.ac(w)){w=C.bi.h(0,w)
w=C.bO.j(0,w==null?"":w)}else w=!0
else w=!1
if(w){w=Math.abs(p*100)
r.a=r.a<0?-w:w}}return new B.H(e,C.j,B.bu(t,x.a))}o=A.cZo(f)
i=B.c([],i)
for(h=w.gH(e);h.k();)i.push(h.gu().aS())
h=o==null
n=h?null:o.a
if(n==null)n=f
m=$.dto().p(n)
v=!1
if(w.gaE(e))if(m!=null){u=m.b
if(u[1].length!==0||C.b.j(u[2].toLowerCase()," and ")){v=u[2]
u=v
u.toString
v=C.b.j(u," ")&&$.Er().ac(v.toLowerCase())}}if(v)n="then "+B.e(m.b[2])
if(w.gaE(e)){w=$.dtn()
w=w.b.test(n)}else w=!1
if(w)return new B.H(e,C.j,B.I(x.a))
l=A.dYp(n)
if(l!=null&&this.aSg(d,e,n,l,g))n="make it "+l
k=this.ag3(d,e,n,g)
if(k==null)k=this.De(d,e,n,g)
if(!h)o.Gu(i,k.a)
A.dQE(i,k)
return k},
a16(d,e,f){return this.dw(d,e,f,null)},
aSg(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aA(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.n5){l=$.lt()
w=n.dP
if(!l.b.test(w)){l=n.dP
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.d3z(l))}else l=!1}if(l)return!1
v=A.bC(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aT(e)
t=l.cv(e,0,new A.aGw(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eI()
w=B.c([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aS())
q=s.ag3(d,w,f,h)
if(q==null)q=s.De(d,w,f,h)
r=q.b
p=J.al(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gT(0)===C.c.gG(w)&&Math.abs(r.gT(0).a)===C.h.a7(v)&&r.gT(0).c!==m.c&&J.aC(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aM(0,new A.aGx(w))&&J.aC(q.a)===l.gt(e)+1},
ag3(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.FJ){w=J.al(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.n5)if(i.fz.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.c.B($.cVM(),new A.aGz(f))){w=$.cVH()
if(!w.b.test(f)){w=$.cVJ()
if(!w.b.test(f)){w=$.cVP()
if(!w.b.test(f)){w=$.cVN()
if(!w.b.test(f)){w=$.dav()
if(!w.b.test(f)){w=$.cTa()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lt()
v=i.dP
w=w.b
u=!1
if(!w.test(v)){v=$.dan()
t=i.dP
if(!v.b.test(t)){v=$.dao()
u=i.dP
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cQh(i.dP,f,i.eV.length===0))if(!i.ahY(f)){if(!w.test(f)){w=$.cL_()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dax()
w=C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(A.Dy(f),$.da7(),""),$.daa(),""),$.daH(),""),$.cKZ(),"bill "),$.dae(),""),$.daG()," "),$.daf(),""),$.dac(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eI()
w=x.R
v=B.c([],w)
for(u=J.aT(e),t=u.gH(e);t.k();)v.push(t.gu().aS())
s=g.De(d,v,f,a0)
r=u.aM(e,new A.aGA(s))
q=C.b.W(A.Dy(f))!==C.b.W(f)
p=J.aC(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.aFV()
n=o.De(d,C.j,C.b.F(f,$.cT8(),""),a0).a
g=J.al(n)
if(g.gt(n)!==1)return h
m=g.gT(n)
l=B.e4(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.cTa()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lt()
g=!g.b.test(f)||A.dF(A.de(f).a).length===0}if(g)return h
if(m.a>0){g=$.daI()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.cTf()
if(v.b.test(g)){g=$.cKZ()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dF(A.de(f).a).length===0){g=$.cKZ()
if(!g.b.test(f)){g=$.d9Z()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aGB(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.Je(o)
i.dP=f
i.i1=null
g=B.w(e,x.a)
g.push(m)
return new B.H(g,B.c([m],w),F.aG)},
De(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dP
v=d.i1
u=v!=null
t=!1
if(u)if(A.cQh(w,a4,d.eV.length===0)){if(d.kd!=null){s=d.j5
s=s.length!==0&&A.bUh(s+" "+w,a4)&&!A.bUh(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ahY(a4)
else u=!1
if(u){r=d.eV
if(!t){w=d.j5+" "+w
u=d.kd
u.toString
r=d.jt
v=u}d.kd=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.q)(r),++p)s.push(r[p].aS())
d.Je(v)
d.i1=null
o=d.De(a2,s,w+" "+A.d3L(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a_(o.a),n=J.al(a3);q.k();){m=q.gu()
l=B.a0(n.aV(a3,new A.aGa(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.q)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.H(s,u,F.aG)}d.kd=d.i1
d.j5=w
d.jt=d.eV
u=A.aFV()
u.Je(d)
d.i1=u
d.eM=w
d.dP=a4
u=x.R
s=B.c([],u)
for(q=J.aT(a3),n=q.gH(a3);n.k();)s.push(n.gu().aS())
d.eV=s
if(q.gaE(a3)){s=$.dyj()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.c.B($.cVM(),new A.aGb(a1)))s=q.gaE(a3)&&A.dYE(a3,a1.a)
else s=n
else s=n
if(s)return new B.H(a3,C.j,B.I(x.a))
s=$.daA()
if(s.b.test(w)){s=$.dab()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.H(a3,C.j,B.I(x.a))
a1.a=C.b.v(a1.a,$.cTg(),new A.aGc())
s=!1
if(q.gaE(a3)){n=$.cVK()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dak()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.b.v(C.b.v(C.b.F(C.b.F(C.b.F(a1.a,$.dyo(),""),$.dy9(),""),$.dyL(),"two times "),$.dyD(),new A.aGd()),$.dxi(),new A.aGe())
a1.a=a4
s=$.cVN().p(a4)
j=s==null?a0:s.b[1]
s=B.aA(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bC(j)*200>i&&A.bC(j)*100<i)a1.a="make it "+j
a4=A.d3L(a3,A.Dy(a1.a))
a1.a=a4
h=C.b.F(a4,$.cVW(),"")
if(h.length===0&&q.gaE(a3))return new B.H(a3,C.j,B.I(x.a))
s=$.lt()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dts().p(a1.a)
s=s==null?a0:s.b[1]
d.er=s==null?d.er:s}else{s=$.du5()
n=a1.a
if(s.b.test(n))d.er=""}s=a1.a
g=$.dvk().p(s)
k=B.aA(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.d3I(n)
s=s[2]
s.toString
s=C.h.a7((n-A.bC(s))*100)===Math.abs(k.a)}if(s)return new B.H(a3,C.j,B.I(x.a))
f=d.qp
o=A.dYQ(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aS())
o=d.LG(a2,a3,d.bP,a5)
A.dYR(d,a2,u,o,d.bP)}if(d.qp===f)d.qp=0
if(d.er.length!==0&&J.db(o.b)){u=B.a0(a2.aT(C.j,"lunch 1 on "+d.er,a5).b)
e=u==null?a0:u.d
for(u=J.a_(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
LG(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.al(b9),b6=b5.gt(b9),b7=b4.p5
b4.p5=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lD
if(w!=null)w=w>=b6||C.c.B(b4.fz,new A.aGD(b6,b9))
else w=!1
if(w){b4.lD=null
b4.fz=B.c([],x.t)
b4.n5=!1}v=new A.aGQ(b4,b9)
if(b6>1){w=$.dar()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aT(b9,"put them together",c1)
b4.aY=""
return u}t=$.da8().p(c0)
w=b7!=null
if(w&&t!=null&&C.b.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bo(b5-C.h.a7(b5/w))
b4.p5=b7
return v.$1(B.aG([s],x.a))}r=$.da_().p(c0)
q=!1
if(r!=null){p=$.cL0()
o=b4.bk
if(!p.b.test(o)){p=r.b[2]
if(!C.b.ab(p.toLowerCase(),"and")){q=p
q.toString
q=!C.c.B(A.dF(A.de(q).a),new A.aGE())&&b5.B(b9,new A.aGF())}}}if(q){b5=r.b
n=b4.LG(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lD!=null){m=b4.LG(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bu(n.c,x.a)
b5.C(0,m.c)
return new B.H(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cL1()
if(w.b.test(c0)){s.bo(k)
s.fr=0
return v.$1(B.aG([s],x.a))}i=$.cTe().p(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).p(j)
if(i!=null&&h!=null){g=new A.aGR()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bo(k)
s.fr=0
p=h.gbp()
q=q[1]
q.toString
e=C.b.dg(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aT(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dh(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.p5=new B.aN(l,k,e)
return v.$1(B.aG([s],x.a))}}}}f=b4.lD
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.fz.length!==0){q=$.cL1()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.c.no(b4.fz))
s.bo(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aS()
t.e=!1
return v.$1(B.aG([s,t],x.a))}d=$.day().p(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jO(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.I(x.a))
s.db=null
s.db=s.aS()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.l0(b5)
if(w)s.fu(a1)
else s.b=null
return v.$1(B.aG([s],x.a))}a3=$.dal().p(c0)
if(a3!=null){q=b4.fz
a4=B.a0(new B.at(q,new A.aGI(b9),B.y(q).i("at<1,aJ>")).ny(0,new A.aGJ(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aS()
a4.e=!1
return v.$1(B.aG([a4],x.a))}}q=$.cTc()
if(q.b.test(c0)&&b4.fz.length!==0){q=A.de(c0).a
p=B.y(q).i("n<1>")
a5=B.w(new B.n(q,new A.aGK(),p),p.i("u.E"))
if(a5.length!==1)a6=0
else{q=b4.fz
if(C.c.gT(a5).f)p=C.c.gT(a5).d
else{p=C.c.gT(a5).e
p=(p==null?0:p)*100}a6=C.c.cv(q,p,new A.aGL(b9),x.S)}if(a6>0){s.db=null
s.db=s.aS()
s.bo(a6)
return v.$1(B.aG([s],x.a))}}q=$.cL0()
if(q.b.test(c0)){q=$.lt()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hL(b9,new A.aGM())
if(a7>=0){q=$.daB()
q=q.b.test(c0)}else q=!1
if(q){b4.lD=a7
b4.fz=B.c([],x.t)
b4.n5=!0
return v.$1(B.I(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aMB(b8,b9,c0,c1)
a8=new A.aGC(u)
b5=B.c([],q)
o=u.a
a9=J.al(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.p(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.al(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.c.B(A.de(c0).a,new A.aGN())
if(b4.n5&&w){b2=!1
if(b0.length===1)if(C.c.gT(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.c.gT(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.c.gT(b0))<a8.$1(f)&&!C.c.B(A.dF(A.de(c0).a),new A.aGO())}if(b2){a9.h(o,f).bo(a8.$1(f)-a8.$1(C.c.gT(b0)))
C.c.D(b4.fz,C.c.gT(b0))
b5=B.bu(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.H(o,b1,b5)}if(b3&&b0.length!==0)b4.n5=!1}if(w&&b0.length===0&&b5.length===1){l=C.c.gT(b5)
if(C.c.j(b4.fz,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bo(a6)
b5=B.bu(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.H(o,b1,b5)}if(l===f){w=$.cTc()
w=w.b.test(c0)}else w=!1
if(w){a6=C.c.cv(b4.fz,a8.$1(l),new A.aGP(a8),x.S)
if(a6>0)a9.h(o,l).bo(a6)
return u}}w=$.cL0()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.c.gT(b5)]-a8.$1(C.c.gT(b5))===C.c.cv(b0,0,new A.aGG(a8),x.S)){if(b4.lD!==C.c.gT(b5))b4.fz=B.c([],q)
b4.lD=C.c.gT(b5)
w=B.w(b4.fz,x.S)
C.c.C(w,b0)
b4.fz=w}else if(b5.length===0&&b0.length>1){b4.lD=C.c.gE(b0)
w=x.S
q=b4.fz=B.bh(b0,1,null,w).dH(0)
a6=B.bh(q,1,null,B.y(q).c).cv(0,a8.$1(C.c.gE(b0)),new A.aGH(a8),w)
w=$.dap()
if(w.b.test(c0)&&a6>0)a9.h(o,C.c.gE(b0)).bo(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.c.gT(b5)).e){q=$.da0()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.p5=new B.aN(C.c.gT(b5),p[C.c.gT(b5)],c0)
return u},
aMB(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.cT9()
if(!a0.b.test(a3)){a0=!1
if(J.db(a2)){w=$.lt()
if(!w.b.test(a3))if(!C.b.j(a3.toLowerCase(),"categor")){a0=$.da2()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.H(a2,C.j,B.I(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aT(a2),u=v.gH(a2);u.k();)w.push(u.gu().aS())
if(d.bk.length!==0&&v.gaE(a2)&&d.cX.length!==v.gt(a2)&&d.d5.length===v.gt(a2)&&B.bk(a2,0,x.a).aM(0,new A.aFY(d))){d.aY=d.bk
d.cX=d.dB=w}t=$.dat().p(a3)
if(t!=null&&C.b.W(d.bk).toLowerCase()===t.b[2].toLowerCase()&&d.d5.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bk(a2,0,x.a),w=J.a_(a0.a),a0=a0.b,v=new B.bW(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a2(B.aX())
u.b.d=d.d5[u.a].d}d.aY=d.bk=""
a0=t.b
return d.KB(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.daw()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bk
u=u.b.test(s)}else u=!1
if(u){r=d.bk+" "+a3
w=B.c([],a0)
for(u=d.d5,s=u.length,q=0;q<u.length;u.length===s||(0,B.q)(u),++q)w.push(u[q].aS())
p=a1.aT(w,r,a4)
w=B.c([],a0)
for(u=J.a_(p.a);u.k();){s=u.gu()
o=B.a0(v.aV(a2,new A.aFZ(s)))
w.push(o==null?s:o)}d.bk=r
d.aY=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.q)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.H(w,a0,B.I(x.a))}d.bk=a3
d.d5=w
m=d.aY.length!==0&&d.cX.length===v.gt(a2)&&B.bk(a2,0,x.a).aM(0,new A.aG_(d))
l=!0
if(!d.js)if(!d.n9){if(d.i2==null){u=$.lt()
if(!(u.b.test(a3)&&v.B(a2,new A.aG0())))if(d.ju==null)if(d.e7.length===0)if(d.e6.length===0)if(!d.eL)if(!d.ht)if(!d.fn){u=$.a1g()
s=d.bg
u=u.b.test(s)||C.b.ab(d.bg,"add ")||v.B(a2,new A.aG1())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.KB(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b25(a1,p,a3))if(!(d.fz.length!==0&&J.ds(p.b,new A.aG2())))if(d.e7.length===0)if(d.e6.length===0)if(!d.eL)if(!v.B(a2,new A.aG3())){if(v.gaE(a2)){v=$.a1g()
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
for(u=d.dB,s=u.length,q=0;q<u.length;u.length===s||(0,B.q)(u),++q)v.push(u[q].aS())
k=a1.aT(v,d.aY+" "+a3,a4)
j=A.dQW(d.aY,w)
i=A.cZs(w,p,a3,d.aY,j)
h=A.cZs(d.dB,k,d.aY+" "+a3,"",!1)
v=p.b
u=J.al(v)
if(u.ga2(v)){s=p.c
g=s.gaE(s)&&C.c.B(A.de(a3).a,new A.aG4())}else g=!1
if(!j){f=!1
if(!g){s=$.dah()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lt()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.c.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.avB()
v=!v.b.test(a3)&&!C.c.B(w,new A.aG5(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bg=""
d.aY=d.aY+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aT(u),o=s.gH(u);o.k();)v.push(o.gu().aS())
d.cX=v
v=B.c([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a0(new B.n(w,new A.aG6(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.q)(v),++q){n=v[q]
if(!C.c.j(w,n))a0.push(n)}return new B.H(v,a0,B.I(x.a))}}if(m){v=p.c
v=v.gaE(v)&&J.dh(p.b)}else v=!0
if(v){d.aY=w.length===0?a3:""
d.dB=w}else if(d.aY.length===0||J.db(p.b)){d.aY=a3
d.dB=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.ctu(a3)||a3.split(" ").length<4){w=$.cL2()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.aY=d.aY+" "+a3}a0=B.c([],a0)
for(w=J.a_(p.a);w.k();)a0.push(w.gu().aS())
d.cX=a0
return p},
KB(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aXq(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.hI
v=$.daz()
if(v.b.test(d4))v=2
else{v=$.da6()
v=v.b.test(d4)?1:0}c9.hI=v
if(c9.e7.length!==0){u=A.de(d4).a
v=x.s
t=B.c([],v)
for(s=$.daD().b5(0,d4),s=new B.dC(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aGg(),B.y(u).i("n<1>")).gt(0)
o=t.length===c9.e7.length
if((s===1||o)&&C.c.aM(u,new A.aGh())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.q)(n),++k){j=n[k]
i=d2.aT(l,C.c.dR(c9.e7,0)+" "+j,d5)
l=i.a
C.c.C(m,i.b)}c9.hI=0
return new B.H(l,m,B.I(x.a))}if(!A.dQT(u))c9.e7=B.c([],v)}h=A.cNo(d2,d4)
if(h.length>1){c9.e7=h
return new B.H(d3,C.j,B.I(x.a))}v=c9.e6
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.e6=o
return new B.H(d3,C.j,B.I(x.a))}c9.e6=""
return d2.aT(d3,o,d5)}v=J.aT(d3)
if(v.B(d3,new A.aGi())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.e6=d4
return new B.H(d3,C.j,B.I(x.a))}g=B.aA(v.aV(d3,new A.aGo()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).p(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.c.aM(A.dF(A.de(t).a),new A.aGp())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aT(d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bu(f.c,x.a)
v.C(0,e.c)
return new B.H(e.a,e.b,v)}}if(c9.eL){c9.eL=!1
return d2.aT(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aGq())){t=$.dai()
t=t.b.test(d4)}else t=!1
if(t){c9.eL=!0
return new B.H(d3,C.j,B.I(x.a))}d=B.aA(v.aV(d3,new A.aGr()))
a0=c9.hH
if(a0!=null&&d!=null){t=$.daj()
if(t.b.test(d4))return new B.H(d3,C.j,B.I(x.a))
c9.hH=null
t=$.da4()
if(t.b.test(d4)){v=a0.a
i=d2.aT(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dad().p(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.hH=new B.d(t,d.c)}a2=B.aA(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aGs()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).p(d4).b[0]
t.toString
a3=B.ap(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bo(f+a3)
return new B.H(d3,C.j,B.aG([a2],x.a))}}a4=c9.ju
a5=c9.fn
a6=c9.ht
c9.ju=null
c9.ht=c9.fn=!1
if(v.gaE(d3)){t=$.das()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.aT(d3,d4,d5)
c9.ju=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.lt()
if(!s.b.test(d4)){t=$.da9()
t=!t.b.test(d4)}}if(t){a7=new A.aGf(a4)
t=B.c([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aS())
s="delete "+d4
i=d2.aT(a7.$1(t),s,d5)
t=i.c
if(t.gaE(t)&&J.dh(i.b))return d2.aT(a7.$1(d3),s,d5)}if(a6){t=$.cTd()
t=t.b.test(d4)}else t=!1
if(t)return new B.H(d3,C.j,B.I(x.a))
if(v.gaE(d3)){t=$.daC()
t=t.b.test(d4)}else t=!1
c9.ht=t
if(a5||v.B(d3,new A.aGt())){t=$.pC()
t=t.b.test(d4)}else t=!1
if(t)return d2.aT(d3,"no, "+d4,d5)
a8=c9.n9
c9.n9=!1
a9=c9.i2
c9.i2=null
if(v.B(d3,new A.aGu())){t=$.dam()
if(t.b.test(d4)){c9.n9=!0
return new B.H(d3,C.j,B.I(x.a))}if(a8){t=$.da1()
t=t.b.test(d4)}else t=!1
if(t)return new B.H(d3,C.j,B.I(x.a))
b0=$.dau().p(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.i2=new B.d(t,v)
return new B.H(d3,C.j,B.I(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.b.j(n,b1.toLowerCase())
b2=a9.b
e=C.b.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aA(v.aV(d3,new A.aGv(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lt()
t=!t.b.test(d4)}if(t){if(A.NP(b3,b1))return new B.H(d3,C.j,B.I(x.a))
b4=d2.jO(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aS()
b3.c=A.l0(b6==null?b1:b6)
if(b5!=null)b3.fu(b5)
return new B.H(d3,C.j,B.aG([b3],x.a))}}}if(v.gaE(d3)){t=$.a1g()
t=t.b.test(d4)}else t=!1
if(t){c9.bg=d4
return new B.H(d3,C.j,B.I(x.a))}b7=c9.bg
c9.bg=""
t=b7.length!==0
if(t){s=$.cL2()
s=s.b.test(d4)}else s=!1
if(s){c9.bg=b7
return new B.H(d3,C.j,B.I(x.a))}s=$.a1g()
if(s.b.test(b7)){s=$.pC()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aT(C.j,v.gG(d3).c+" "+d4+" "+C.b.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.w(d3,v)
s=i.b
C.c.C(t,s)
return new B.H(t,s,B.I(v))}b8=c9.js
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.js=s.b.test(d4)&&v.gaE(d3)
b9=A.de(d4)
if(b8){s=$.pC()
s=s.b.test(d4)}else s=!1
if(s)return d2.aT(d3,"no, "+d4,d5)
if(b8&&!C.c.B(b9.a,new A.aGj())&&d2.eP(d4)){c9.fn=!0
return d2.aT(d3,"no, "+d4,d5)}c0=$.da5().p(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aT(d3,t,d5)
v=v[2]
v.toString
c9.bg=v
return i}s=$.cTb()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aT(d3,b7+" "+d4,d5)
c1=B.aA(d3)
for(v=J.a_(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.d6(c2)===B.d6(new B.ac(r,0,!1))}}if(r){r=Date.now()
s.d=new B.ac(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aGk())){t=$.pC()
s=!0
if(!t.b.test(d4)){t=$.daE()
if(!t.b.test(d4))t=C.c.B(b9.a,new A.aGl())&&C.c.aM(b9.a,new A.aGm())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aT(d3,b7+" "+d4,d5)
if(v.gaE(d3)){q=$.dag().p(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aT(d3,"no, "+C.b.W(v),d5)}}c5=B.aA(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pC()
if(r.b.test(d4)){s=E.oG(d2.aT(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.H(d3,C.j,B.I(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pC()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oG(d2.aT(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aT(d3,"no, "+d4,d5)}c7=$.daJ().p(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.KB(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bu(f.c,x.a)
v.C(0,e.c)
return new B.H(e.a,f.b,v)}c8=A.dQV(d2,d4,d5)
i=d2.aT(d3,d4,d5)
if(c8!=null){c9.bg=". "+c8
return i}if(b8){t=i.c
t=t.gaE(t)&&!C.c.B(b9.a,new A.aGn())}else t=!1
if(t)c9.fn=!0
t=!1
if(v.gaE(d3))if(J.dh(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bg="add a tip of"
else{if(J.dh(i.b)){t=i.c
t=t.ga2(t)&&d2.eP(d4)}else t=!1
if(t)c9.bg=v.ga2(d3)?d4:". "+d4}return i}}
A.rN.prototype={
a_(){return"K."+this.b}}
A.bt.prototype={
glq(){var w,v=this,u=v.a
A:{if(D.ai===u||D.bS===u||D.fg===u){w=v.c
break A}if(D.Y===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dO===u){w="^"
break A}if(D.iG===u){w="%"
break A}if(D.xI===u){w="@"
break A}if(D.dP===u){w="*"
break A}w=null}return w}}
A.pS.prototype={
gbZ(){var w=this.a
return new B.at(w,new A.aDu(),B.y(w).i("at<1,i>")).aa(0," ")},
bQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.q)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glq()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a0(d.rK(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.c.du(s,new A.aDs(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.c.aZ(r,j,i))
if(h==null)continue
r=B.w(C.c.aZ(g.a,0,j),w)
C.c.C(r,h)
C.c.C(r,C.c.dA(g.a,i))
g.a=r
t=j<s.length?s[j]+J.zP(h,0,new A.aDt(),u):l}}}
A.oA.prototype={}
var z=a.updateTypes(["t(bt)","z<bt>(cx,z<bt>)","z<bt>?(cx,z<bt>)","t(pU)","i(bt)","i(eh)","z<bt>(l,z<bt>)","t(z<bt>)","z<bt>?(l,l,z<bt>[l?])","z<bt>(dZ,l,z<bt>{start:ac?})","z<bt>?(i,z<bt>[l])","l(bt,bt)","z<bt>?(bt,ac)","oA?()","t(Do)","bt?(cx,z<bt>,i?{own!t})","x(z<bt>,z<bt>)","x(z<bt>)","x(z<bt>,l,l)","f2(bt)","z<bt>?(t(aJ))","bt(bt,l)","l(bt)","i?(i)","ee(ee,pU)","x(bt)","l(l,bt)","bt(l)","bF<i,oA>()","oA()","i(i)","t(i)"])
A.ct1.prototype={
$1(d){var w=this.a
return C.e.a8(B.jh(B.N(w),B.X(w),B.ak(w),0,0,0,0,0).dv(B.jh(B.N(d),B.X(d),B.ak(d),0,0,0,0,0)).a,864e8)},
$S:97}
A.cts.prototype={
$2(d,e){return B.c([new A.bt(D.dO,new B.at(e,new A.ctt(),B.y(e).i("at<1,i>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+6}
A.ctt.prototype={
$1(d){return d.b},
$S:z+4}
A.ct2.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.ct3.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.ct4.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.ctf.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aV(t,null)
w=t==null?D.VC.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.b.ab(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.qQ(B.N(u),B.X(u)-w,B.ak(u))),e)}u=u
u.toString
u=C.b.ab(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cti.prototype={
$2(d,e){var w,v,u=d.b,t=D.kr.h(0,u[2])
t.toString
w=C.e.S(B.d6(this.a)-t,7)
u=u[1]
u.toString
v=B.ap(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.ctj.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zp(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.qQ(B.N(v),B.X(v)-1,w)),e)}return v},
$S:z+2}
A.ctk.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kr.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.d6(this.b)-w+7,e)},
$S:z+1}
A.ctl.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.ctm.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.ctn.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cto.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kr.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.d6(this.b)-w-7,e)},
$S:z+1}
A.ct5.prototype={
$2(d,e){var w,v=D.kr.h(0,d.b[1])
v.toString
w=C.e.S(v-B.d6(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.ct6.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.ct7.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.ct8.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.ctr.prototype={
$1(d){var w=this.a,v=C.c.bK(w.a,C.c.gE(d))
return v<1||!D.eAw.j(0,w.a[v-1].c)},
$S:z+7}
A.ct9.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.qQ(B.N(w),B.X(w)-1,B.ak(w))),e)}else w=null
return w},
$S:z+2}
A.cta.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.h5.h(0,q[2])
p.toString
w=r.a
v=p>B.X(w)?1:0
u=B.N(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.av(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.av(u,p+1,0,0,0,0,0)
break A}q=B.av(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.ctb.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aV(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.b.ab(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.ctc.prototype={
$2(d,e){var w,v=D.kr.h(0,d.b[1])
v.toString
w=C.e.S(B.d6(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.ctp.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.ctq(w)
u=g==null
t=A.qQ(u?B.N(r.b):g,e,d)
if(u){u=r.b
s=A.qQ(B.N(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.qQ(B.N(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+8}
A.ctq.prototype={
$1(d){return J.cMk(this.a.$1(d))},
$S:97}
A.ctd.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zp(u)
if(w==null)v=null
else{u=D.h5.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aV(v==null?"":v,null))}return v},
$S:z+2}
A.cte.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zp(u)
if(w==null)v=null
else{u=D.h5.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aV(v==null?"":v,null))}return v},
$S:z+2}
A.ctg.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ap(v,null)
w=D.h5.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cth.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zp(u)
if(w==null)return null
u=this.a
v=A.qQ(B.N(u),B.X(u),w)
if(v.eO(u))v=A.qQ(B.N(u),B.X(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.co8.prototype={
$4$start(d,e,f,g){var w=new B.at(f,new A.cod(),B.y(f).i("at<1,i>")).aa(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bt(D.iG,w,"",0,null,!1,!1,0,new B.f2(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+9}
A.cod.prototype={
$1(d){return d.b},
$S:z+4}
A.coi.prototype={
$1(d){var w=this.a,v=D.kr.h(0,C.b.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fI(B.cC(C.e.S(v-B.d6(w),7),0,0,0,0,0).a)},
$S:139}
A.coo.prototype={
$2(d,e){var w=this.a,v=A.qQ(B.N(w),d,e)
return v.eD(w)?A.qQ(B.N(w)+1,d,e):v},
$S:448}
A.cmu.prototype={
$2(d,e){return B.c([new A.bt(D.iG,new B.at(e,new A.cmh(),B.y(e).i("at<1,i>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cmh.prototype={
$1(d){return d.b},
$S:z+4}
A.co_.prototype={
$3(d,e,f){var w=A.zp(d)
return w==null?null:this.a.$4$start(C.aT,f,e,A.cRT(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+10}
A.cmv.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cmw.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cmH.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cmS.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cn2.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ap(w,null))},
$S:z+2}
A.cnd.prototype={
$2(d,e){var w=d.b,v=D.h5.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zp(w)
if(w==null)w=1}return this.a.$4$start(C.bN,1,e,this.b.$2(v,w))},
$S:z+1}
A.cno.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h5.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zp(v)
if(v==null)v=1
return this.a.$4$start(C.bN,1,e,this.b.$2(u,v))},
$S:z+1}
A.cnz.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aV(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aL,w,e,this.b.$1(u))},
$S:z+1}
A.cnK.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aL,1,e,this.b.$1(w))},
$S:z+1}
A.coh.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.dY
break
case"w":w=C.aL
break
case"m":w=C.aT
break
default:w=C.bN
break}return w},
$S:1208}
A.cnU.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aV(w,null)
if(w==null){v=D.VC.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cmx.prototype={
$2(d,e){this.a.bQ(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cmg(this.c,e))},
$S:142}
A.cmg.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cmy.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zp(t)
v=C.c.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bt(D.iG,C.c.gE(e).b,"",0,u,!1,!1,0,new B.f2(v.a,v.b,A.cRT(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cmz.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.q)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.c.gE(e)],t)
C.c.cC(s,new A.cmf())
return B.c([C.c.gE(s)],t)},
$S:z+1}
A.cmf.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+11}
A.cnV.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bt(D.iG,d.b,"",0,null,!1,!1,0,new B.f2(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+12}
A.cmA.prototype={
$2(d,e){var w,v=d.b,u=D.h5.h(0,v[1])
u.toString
v=v[2]
w=B.aV(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.X(v)?B.N(v)+1:B.N(v)}return this.b.$2(C.c.gE(e),B.av(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cmB.prototype={
$2(d,e){var w=C.c.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.av(B.ap(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cmC.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ap(t,null)
t=C.c.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.c.gE(e)
switch(u[2]){case"weeks":u=v.fI(B.cC(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.av(B.N(v)+w,B.X(v),B.ak(v)-1,0,0,0,0)
break
default:u=B.av(B.N(v),B.X(v)+w,B.ak(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.ctv.prototype={
$1(d){return d.a!==D.ai},
$S:z+0}
A.ctw.prototype={
$1(d){return d.c},
$S:z+4}
A.ctx.prototype={
$1(d){return d.b},
$S:z+4}
A.chx.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dFu(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.q)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.d6d(q,u))return r.b}return null},
$S:z+13}
A.aEz.prototype={
$1(d){return!d.f},
$S:6}
A.aEJ.prototype={
$1(d){return A.x0(d)===this.a},
$S:3}
A.aEK.prototype={
$1(d){return A.x0(d)===this.a},
$S:3}
A.aEL.prototype={
$1(d){return d.length>3&&C.b.j(this.a," "+A.x0(d)+" ")},
$S:3}
A.aEC.prototype={
$1(d){return this.a.gDO().h(0,d.a)===A.x0(this.b.c)},
$S:6}
A.aED.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+14}
A.aEE.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aEF.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aEH.prototype={
$1(d){return J.p(B.a0(d.e.a),"eat")},
$S:z+3}
A.aEI.prototype={
$1(d){return J.p(B.a0(d.e.a),"food")},
$S:z+3}
A.aEG.prototype={
$1(d){return d.a===D.ai&&$.dMK().j(0,d.c)},
$S:z+0}
A.aEA.prototype={
$1(d){return J.p(B.a0(d.e.a),"gifts")},
$S:z+3}
A.aEB.prototype={
$1(d){var w=d.c
return!D.eAi.j(0,w)&&!D.eze.j(0,w)},
$S:z+3}
A.ctz.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga3w();++w)v.push(w)
return new B.hS(d.a3x(v),x.X).hf(0)},
$S:0}
A.ctA.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.ctB.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.ctC.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.ctD.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aEN.prototype={
$2(d,e){return e.length-d.length},
$S:59}
A.aEU.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.avz().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.L9(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.cZn(d.h(0,3))
u=d.h(0,5)==null?0:A.cZn(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.q2.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.b.bU(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aEV.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aF0.prototype={
$3(d,e,f){var w,v,u=$.avA().h(0,f.toLowerCase())
u.toString
w=A.cZl(e)
this.a.push(new B.d(w,u))
v=$.d9U()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.cZm(w,u)
return u},
$S:1210}
A.aEW.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aEX.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aEY.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cNk(t)
s.toString
if(!E.L9(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.b.ab(t,"pound")){w=$.d9V()
v=C.b.a5(this.a.a,d.gbp())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.cZl(w)
v=d.h(0,3)
v=B.aV(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.avz().ac(t)||d.h(0,3)!=null)s=A.cZm(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aEZ.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.ap(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aF_.prototype={
$1(d){var w=E.Ed(d.b),v=$.rq
if(v.length===0)v=$.hj
return w.a===v},
$S:108}
A.aER.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aES.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:108}
A.aET.prototype={
$1(d){return d.b},
$S:1211}
A.aEO.prototype={
$1(d){return d.a===this.a},
$S:108}
A.aEP.prototype={
$1(d){return d.ch==null},
$S:2}
A.aEQ.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:31}
A.c0p.prototype={
$1(d){var w=this.a
return A.za(w.a,w.b,d,w.d).iL()},
$S:1212}
A.c0n.prototype={
$1(d){return this.a.f8(C.c.jv(A.de(d).a,new A.c0o()),D.cg)},
$S:73}
A.c0o.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c0q.prototype={
$1(d){return C.h.ap(d/100,2)},
$S:37}
A.c0j.prototype={
$1(d){var w,v=A.de(d)
A.a0X(v,this.a.d,!1)
w=v.a
w=B.a0(new B.n(w,new A.c0k(),B.y(w).i("n<1>")))
return w==null?null:w.w},
$S:206}
A.c0k.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c0i.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gqT()
u=d.d
t=C.e.a8(v.dv(B.av(B.N(u),B.X(u),B.ak(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aS()
v.db=null
v.oz(s,w.d)
f.push(v)},
$S:1213}
A.c0g.prototype={
$1(d){return d.e},
$S:2}
A.c0l.prototype={
$1(d){return A.dF(A.de(d).a).length!==0},
$S:3}
A.c0m.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a_(A.za(w.a,B.c([],x.R),d,w.d).iL().b);w.k();)v.push(w.gu().c)
return v},
$S:237}
A.c0h.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:108}
A.c1b.prototype={
$1(d){return this.a.f8(C.c.jv(A.de(d).a,new A.c1c()),D.cg)},
$S:73}
A.c1c.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c10.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c11.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c15.prototype={
$1(d){return J.bH(d,new A.c17()).cv(0,0,new A.c18(),x.S)},
$S:107}
A.c17.prototype={
$1(d){return d.e},
$S:2}
A.c18.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:31}
A.c_5.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_6.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c1e.prototype={
$1(d){return d.e},
$S:2}
A.c1f.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c1g.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c1h.prototype={
$1(d){return d.e},
$S:2}
A.c1i.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.bYX.prototype={
$1(d){return d.e},
$S:2}
A.bYY.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c_f.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c_g.prototype={
$2(d,e){return B.c([C.c.kH(e,new A.c_d())],x.U)},
$S:z+1}
A.c_d.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c_h.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c_j.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.b.W(C.b.N(this.a.gbZ(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c_k.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c_l.prototype={
$2(d,e){var w
if(!C.c.gG(e).f){w=d.b[1]
w.toString
w=B.ap(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c_m.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c_8(),B.y(r).i("n<1>")).gt(0)<=1||C.c.gG(e).f||C.c.gG(e).a!==D.Y)return t
r=s.a
if(!B.bh(r,C.c.bK(r,C.c.gG(e))+1,t,B.y(r).c).B(0,new A.c_9())){r=C.c.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.c.gE(e).c==="bus"||C.c.gE(e).c==="flight"){r=s.a
r=B.bh(r,C.c.bK(r,C.c.gG(e))+1,t,B.y(r).c).a4P(0,new A.c_a())
w=B.w(r,r.$ti.i("u.E"))
if(C.c.B(w,new A.c_b())||A.dF(w).length!==0)return t
v=C.c.bK(s.a,C.c.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.Y||s===D.bS||u.c==="and"}else s=!1
if(s)return t}s=new B.at(e,new A.c_c(),B.y(e).i("at<1,i>")).aa(0," ")
if(A.L2(C.c.gE(e).c)!=null||C.c.gE(e).c==="iphone"||C.c.gE(e).c==="ps"||C.c.gE(e).c==="galaxy"||C.c.gE(e).c==="ipad")r=C.c.gE(e).c==="ps"?"playstation":C.c.gE(e).c
else r="number_name"
return B.c([A.oz(s,r)],x.U)},
$S:z+2}
A.c_8.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c_9.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c_a.prototype={
$1(d){return d.a!==D.Y},
$S:z+0}
A.c_b.prototype={
$1(d){return d.a===D.bS||d.c==="and"},
$S:z+0}
A.c_c.prototype={
$1(d){return d.b},
$S:z+4}
A.c_N.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.iM().j(0,t)||!this.b.j(0,t))return null
if(!(J.ds(this.a.b,new A.c_L(t))||A.L2(t)!=null))return null
t=this.c
w=C.b.W(C.b.a5(t.gbZ(),d.gbp()))
v=C.b.W(C.b.N(t.gbZ(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.ak4)
return t},
$S:z+2}
A.c_L.prototype={
$1(d){return d.e&&A.KO(d).j(0,this.a)},
$S:2}
A.c0b.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ap(p,q)
v=C.c.kH(e,new A.c09())
if(w<2||w>30)return q
p=B.y(e).i("n<1>")
p=B.w(new B.n(e,new A.c0a(),p),p.i("u.E"))
p=B.c([new A.bt(D.Y,v.b,"",this.a.f8(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.q)(e),++t){s=e[t]
if(s.a===D.ai){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c09.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c0a.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.c0c.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.c0d.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ap(t,u)
v=C.c.kH(e,new A.c08())
return B.c([new A.bt(D.Y,v.b,"",this.a.f8(v,D.cg)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c08.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c0e.prototype={
$1(d){var w,v
if(d.a===D.ai){w=d.c
v=$.iM().j(0,w)
w=!v&&C.b.bM(w,"s")}else w=!1
return w},
$S:z+0}
A.c0f.prototype={
$1(d){return J.p(B.a0(d.e.a),"eat")},
$S:z+3}
A.c_y.prototype={
$1(d){return d.e},
$S:2}
A.c_z.prototype={
$2(d,e){var w=null,v=d.b,u=B.bh(e,e.length-v[1].split(" ").length,w,B.y(e).c),t=new B.at(u,new A.c_r(),u.$ti.i("at<aL.E,i>")).aa(0," ")
if($.iM().j(0,v[1])||C.c.B(e,new A.c_s()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bt(D.dP,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c_r.prototype={
$1(d){return d.b},
$S:z+4}
A.c_s.prototype={
$1(d){return d.a!==D.ai},
$S:z+0}
A.c_A.prototype={
$2(d,e){return B.c([D.ak1],x.U)},
$S:z+1}
A.c_H.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.b.F(C.b.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.at(e,new A.c_J(),B.y(e).i("at<1,i>")).aa(0," ")
s=t.length
if(s!==0){v=C.b.nf(w.toLowerCase(),t)
if(v>=0)t=C.b.N(w,v,v+s)}return new A.bt(D.dP,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c_J.prototype={
$1(d){return d.b},
$S:z+4}
A.c_u.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.b.ot(C.b.N(e,0,t.index)),r=C.b.a5(e,d.gbp()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
$S:304}
A.c_w.prototype={
$2(d,e){var w=this.a
return w.bQ(d,new A.c_x(w,e,this.b,this.c))},
$S:1215}
A.c_x.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gbZ(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.b.W(p).split(" "),x.s)
if(n==null)n=C.n
w=!1
if(n.length===2){v=d.gbp()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.b.ot(q)
p.toString
if(C.b.bM(q,C.b.W(p)))if(A.L2(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.b.N(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.b.a5(r,d.gbp())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bt(D.dP,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.c.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c_B.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c_C.prototype={
$2(d,e){return B.c([new A.bt(D.dP,C.c.gE(e).b,C.c.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c_D.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.bZY.prototype={
$2(d,e){return C.c.aZ(e,0,e.length-1)},
$S:z+1}
A.bZZ.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.y(e).c
v=B.bh(e,0,B.d2(t,"count",x.S),w)
v=B.c([new A.bt(D.fg,new B.at(v,new A.bZX(),v.$ti.i("at<aL.E,i>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.c.C(v,B.bh(e,t,u,w))
return v},
$S:z+2}
A.bZX.prototype={
$1(d){return d.b},
$S:z+4}
A.c__.prototype={
$2(d,e){return B.c([new A.bt(D.fg,new B.at(e,new A.bZW(),B.y(e).i("at<1,i>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.bZW.prototype={
$1(d){return d.b},
$S:z+4}
A.c_0.prototype={
$2(d,e){return B.c([new A.bt(D.fg,"",C.c.B(e,new A.bZV())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.bZV.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.bZe.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.bZf.prototype={
$1(d){var w=d.a
return w===D.ai||w===D.fg},
$S:z+0}
A.bZg.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.bZr.prototype={
$1(d){return d.glq()},
$S:z+4}
A.bZs.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dP)if(w!==D.bS)w=w===D.ai&&$.iM().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.bZt.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bZu.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bZw.prototype={
$1(d){var w=d.a
if(w!==D.dO)w=w===D.xI&&!C.c.B(this.a,new A.bZd())
else w=!0
return w},
$S:z+0}
A.bZd.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bZv.prototype={
$1(d){return d.a===D.bS},
$S:z+0}
A.bZx.prototype={
$1(d){return!d.e},
$S:2}
A.c_Y.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c_Z.prototype={
$1(d){var w=$.cLK()
return!w.b.test(d.c)},
$S:z+0}
A.c0_.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c00.prototype={
$1(d){var w
if(d.a!==D.bS){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.bZ0.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:z+0}
A.bZ1.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bZ2.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dO)if(w!==D.bS)w=w===D.ai&&$.iM().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.bZ4.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bZ5.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c_7.prototype={
$1(d){return d==="and"||d==="&"?d:A.l0(d)},
$S:25}
A.c0D.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c0E.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c0F.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c0s.prototype={
$1(d){return C.c.B(this.a,new A.c0t(d))},
$S:17}
A.c0t.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c0u.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c0B(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.c.B(d,new A.c0v())||C.c.B(e,new A.c0w())?2.5:4)
else w=0
v=A.dF(d)
u=A.dF(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a1F()
s=C.c.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.c.B(v,new A.c0x())
s=C.c.B(u,new A.c0y())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a1F()
s=C.c.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.c.aV(t[q],new A.c0z()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bS){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.c.aZ(p,0,o))>0&&k.$1(C.c.dA(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aA(new B.n(d,new A.c0A(),B.y(d).i("n<1>")))
if(l!=null){t=$.cLQ()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c0B.prototype={
$1(d){var w=A.ut(d).length
return w+(J.ds(d,new A.c0C())?1:0)},
$S:z+17}
A.c0C.prototype={
$1(d){return d.z!=null||d.a===D.dP},
$S:z+0}
A.c0v.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c0w.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.c0x.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c0y.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c0z.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c0A.prototype={
$1(d){return d.a!==D.bS},
$S:z+0}
A.c0r.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bS){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dP)w=(q==null?null:q.a)!==D.bS
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bS||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a1F()
u=C.c.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a1F()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.ai){w=B.b("^(?:a|an|the|my|some)$",!0,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a1F()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dO&&q.a!==D.bS)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cLQ()
w=C.c.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cLQ()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.bZc.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:176}
A.bZG.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.bZH.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bZI.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.bZN.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.bZO.prototype={
$1(d){return d.e},
$S:301}
A.bZP.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bZQ.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.b.W(v)
w=v}else w=!1
return w},
$S:6}
A.bZR.prototype={
$1(d){return d.y},
$S:z+0}
A.c0J.prototype={
$1(d){return d.a!==D.bS},
$S:z+0}
A.c0K.prototype={
$1(d){return d.b},
$S:z+4}
A.c_W.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c0W.prototype={
$1(d){return C.b.b5("@",C.b.N(this.a,0,d)).gt(0)},
$S:26}
A.c0X.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).p(this.a)
return w==null?null:this.b[this.c.$1(w.gbp()-1)].a},
$S:75}
A.c0Z.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).p(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.l0(w)}return w},
$S:75}
A.c0L.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.c0M.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c0N.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c0O.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c0P.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bBM.prototype={
$1(d){return d.e},
$S:2}
A.bB9.prototype={
$2(d,e){return C.e.bL(Math.abs(d.a),Math.abs(e.a))},
$S:137}
A.bBa.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a8(w,100)===v},
$S:2}
A.bBb.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bBc.prototype={
$2(d,e){return C.e.bL(e.length,d.length)},
$S:59}
A.bBd.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bBe.prototype={
$2(d,e){return C.e.bL(d.a,e.a)},
$S:1217}
A.bBq.prototype={
$1(d){return d.Q},
$S:z+0}
A.bBr.prototype={
$1(d){return d.dy},
$S:2}
A.bBs.prototype={
$1(d){return d.db!=null},
$S:2}
A.bBD.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.bBE.prototype={
$1(d){return d.b},
$S:z+4}
A.bBF.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bBG.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bBH.prototype={
$1(d){return d!==this.a},
$S:2}
A.bBI.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:2}
A.bBJ.prototype={
$1(d){return!C.c.j(this.a.a,d)},
$S:2}
A.bBK.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bBt.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bB8.prototype={
$1(d){var w=$.cLK()
return!w.b.test(d.c)},
$S:z+0}
A.bAN.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bAO.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bAP.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bAZ.prototype={
$1(d){return d.a===D.iG},
$S:z+0}
A.bB_.prototype={
$1(d){return d.a===D.iG},
$S:z+0}
A.bB0.prototype={
$1(d){return d.a===D.dP},
$S:z+0}
A.bB1.prototype={
$1(d){return d.at},
$S:2}
A.bB2.prototype={
$1(d){return d.c},
$S:z+4}
A.bB3.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bB4.prototype={
$1(d){return A.l0(d.c)},
$S:z+4}
A.bBm.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bBn.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bDy.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oz(w,w))}return v},
$S:z+1}
A.bDz.prototype={
$1(d){return!d.e&&A.KO(d).j(0,this.a.b[1])},
$S:2}
A.bDA.prototype={
$1(d){return d.e},
$S:2}
A.bDL.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bDT.prototype={
$1(d){return d.dy},
$S:2}
A.bE0.prototype={
$1(d){var w=this.a.rv(d)
return w==null?null:B.aA(w.a)},
$S:131}
A.bE2.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.b.W(d)
return w.b.test(v)},
$S:3}
A.bE_.prototype={
$2(d,e){this.a.oM(d)
J.r0(d,e)
this.b.r.C(0,d)
return!0},
$S:1218}
A.bDU.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bDV.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bE1.prototype={
$1(d){return this.a.f8(this.b,this.c.ma(d))},
$S:1219}
A.bDW.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bDX.prototype={
$1(d){var w=this
if(w.a)d.fr=w.b-w.c
d.bo(w.b)},
$S:9}
A.bDY.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bDZ.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bDB.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.bDC.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bDD.prototype={
$1(d){return d.bo(Math.abs(d.a)+this.a)},
$S:9}
A.bDE.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bDF.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bo(Math.abs(w)*v)},
$S:9}
A.bDG.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a.f8(this.b,D.cg))},
$S:9}
A.bDH.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a7(w*this.a/100),u=this.b
if(u&&C.b.j(this.c,"tip"))d.fr=v
d.bo(w+(u?v:-v))},
$S:9}
A.bDI.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bDJ.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bDK.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bDM.prototype={
$1(d){var w=this.a
d.fr=w-Math.abs(d.a)
d.bo(w)},
$S:9}
A.bDN.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bDO.prototype={
$1(d){return Math.abs(d.a)===this.a.f8(this.b[0],this.c.ma(d))},
$S:2}
A.bDP.prototype={
$1(d){return d.bo(this.a.f8(this.b[1],this.c.ma(d)))},
$S:9}
A.bDQ.prototype={
$1(d){return C.e.a8(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bDR.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bo(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bDS.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bo(this.a.f8(w,this.c.ma(d)))},
$S:9}
A.bEu.prototype={
$1(d){var w,v=C.c.hL(this.a,d)
if(v<0||v>3)return null
w=D.NG[v]
return B.c([D.us,A.oz(w,w),D.ER],x.U)},
$S:z+20}
A.bEm.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.de(u)
u=this.a
A.a0X(w,u.d,!1)
t=w.a
t=B.a0(new B.n(t,new A.bEk(),B.y(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bEl(u,v))},
$S:z+2}
A.bEk.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bEl.prototype={
$1(d){var w=this.a.gqT(),v=d.d
return C.e.a8(w.dv(B.av(B.N(v),B.X(v),B.ak(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bEn.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qI(v)
return w==null?null:this.b.$1(new A.bEj(w))},
$S:z+2}
A.bEj.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bEo.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bEp.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bEq.prototype={
$2(d,e){return this.a.length===2?D.d9V:D.cFm},
$S:z+1}
A.bEr.prototype={
$2(d,e){return B.c([e[0],e[1],D.EQ],x.U)},
$S:z+1}
A.bEs.prototype={
$2(d,e){var w=this.a,v=C.c.hL(w,new A.bEi(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.NG[u]
return B.c([D.us,A.oz(w,w),D.ER],x.U)},
$S:z+2}
A.bEi.prototype={
$1(d){return A.KO(d).j(0,this.a.b[2])},
$S:2}
A.bEt.prototype={
$2(d,e){var w=C.c.hL(e,new A.bEh()),v=B.c([C.c.gE(e)],x.U)
C.c.C(v,C.c.dA(e,w))
v.push(D.ES)
C.c.C(v,C.c.aZ(e,2,w))
return v},
$S:z+1}
A.bEh.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bDx.prototype={
$1(d){var w,v=d==null?null:this.a.rv(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.c.gT(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.c.gT(v.a):null},
$S:1220}
A.bDg.prototype={
$1(d){return d.e=!1},
$S:9}
A.bDh.prototype={
$1(d){return d.bo(C.h.eH(Math.abs(d.a)/100)*100)},
$S:9}
A.bDi.prototype={
$1(d){return d.e=!1},
$S:9}
A.bDp.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bDq.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.f8(this.b[0],this.c.ma(d))
else w=!1
return w},
$S:2}
A.bDr.prototype={
$1(d){return d.bo(this.a.f8(this.b[1],this.c.ma(d)))},
$S:9}
A.bDs.prototype={
$1(d){return d.bo(this.a.f8(this.b,this.c.ma(d)))},
$S:9}
A.bDt.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bDu.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:31}
A.bDv.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bDw.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bDj.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bDk.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bo(Math.abs(w)+v)},
$S:9}
A.bDl.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bDm.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bDn.prototype={
$1(d){var w=this.a
d.fr=w-this.b
d.bo(w)},
$S:9}
A.bDo.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.fr=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bo(Math.abs(u)+w)},
$S:9}
A.bE3.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bE4.prototype={
$1(d){d.fu(this.a.a)
d.y=null
return d},
$S:9}
A.bE5.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bE9.prototype={
$1(d){return d.a===D.dO},
$S:z+0}
A.bEa.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEb.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bEc.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEd.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEe.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEf.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bEg.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bE6.prototype={
$2(d,e){return d+e.a},
$S:31}
A.bE7.prototype={
$1(d){var w
if(d!==C.c.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.l0(w)}},
$S:9}
A.bE8.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bEM.prototype={
$2(d,e){return new A.bt(D.Y,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bEN.prototype={
$1(d){var w=this.b.a,v=B.y(w).i("n<1>")
w=B.w(new B.n(w,new A.bEO(),v),v.i("u.E"))
return this.a.f8(d,w)},
$S:z+22}
A.bEO.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.bEA.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bEB.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bEC.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ap(v,null)
return w>1&&!C.c.gG(e).f?B.c([this.a.$2(C.c.gE(e),this.b.$1(C.c.gE(e))*w)],x.U):null},
$S:z+2}
A.bEE.prototype={
$2(d,e){var w,v=this.a.$1(C.c.gE(e)),u=d.b,t=u[3]
t.toString
w=B.ap(t,null)
t=C.c.gE(e)
return B.c([this.b.$2(t,C.h.a7(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bEF.prototype={
$2(d,e){var w=B.y(e).i("n<1>"),v=B.w(new B.n(e,new A.bEz(),w),w.i("u.E")),u=this.a.$1(C.c.gE(v))-this.b.f8(C.c.gG(v),D.cg)
return u>0?B.c([this.c.$2(C.c.gE(v),u)],x.U):null},
$S:z+2}
A.bEz.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bEG.prototype={
$2(d,e){var w,v=B.y(e).i("n<1>"),u=B.w(new B.n(e,new A.bEy(),v),v.i("u.E"))
v=d.b[2]
v.toString
w=B.ap(v,null)
return w>1?B.c([this.a.$2(C.c.gE(u),this.b.$1(C.c.gE(u))*w)],x.U):null},
$S:z+2}
A.bEy.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bEH.prototype={
$2(d,e){var w=C.c.kH(e,new A.bEx()),v=C.c.gE(e),u=this.b.f8(C.c.gE(e),D.cg),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.ap(t,null))],x.U)
if(w===C.c.gE(e))t.push(w)
return t},
$S:z+1}
A.bEx.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bEI.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ap(p,null)
p=!0
if(w>=2)if(!C.c.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.c.kH(e,new A.bEw())
if(u!==C.c.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.c.aZ(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.q)(p),++t){s=p[t]
if(s.a===D.ai){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bEw.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bEJ.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bEK.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.c.kH(e,new A.bEv())
return B.c([],x.U)},
$S:z+2}
A.bEv.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bEL.prototype={
$2(d,e){var w=this,v=w.a.$1(C.c.gE(e))-w.b.f8(w.c,D.cg)
return v>0?B.c([w.d.$2(C.c.gE(e),v)],x.U):null},
$S:z+2}
A.bED.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aFL.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aFM.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.aFS.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aFF.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aFG(B.I(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u){t=w[u]
s=C.b.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.b.bM(s," account"))j.$2(C.b.N(s,0,s.length-8),t)
r=C.c.gE(s.split(" "))
if(B.em(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.em(s," ",0)&&s.length>6)j.$2(C.b.N(s,0,3)+" "+C.b.a5(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cxm[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.q)(w),++m){t=w[m]
l=C.b.c5(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.c.B(l,new A.aFD(q))){for(o=J.a_(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.c.cC(k,new A.aFE())
return k},
$S:281}
A.aFG.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:273}
A.aFD.prototype={
$1(d){return J.ds(this.a.a,new A.aFC(d))},
$S:3}
A.aFC.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.b.ab(w,d)},
$S:3}
A.aFE.prototype={
$2(d,e){return C.e.bL(e.a.length,d.a.length)},
$S:278}
A.aFN.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aFO.prototype={
$1(d){return d.d},
$S:12}
A.aFH.prototype={
$1(d){return d.a==="cash"},
$S:460}
A.aFT.prototype={
$1(d){return d.a==="savings"},
$S:460}
A.aFU.prototype={
$1(d){return!d.d},
$S:12}
A.aFQ.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aFR.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.L2(u.b)!=null&&!D.eAp.j(0,u.b),s=this.b,r=C.b.ot(C.b.N(s.gbZ(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.b.a5(s.gbZ(),d.gbp())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bt(D.xI,new B.at(e,new A.aFP(),B.y(e).i("at<1,i>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aFP.prototype={
$1(d){return d.b},
$S:z+4}
A.aFI.prototype={
$1(d){return d.a===D.ai},
$S:z+0}
A.aFJ.prototype={
$1(d){return d.c},
$S:z+4}
A.aFK.prototype={
$1(d){return!d.f&&A.x0(d.b)===A.x0(this.a.c)},
$S:6}
A.aFA.prototype={
$1(d){var w=$.d9Y()
return!w.b.test(d.c)},
$S:z+0}
A.aFB.prototype={
$1(d){return d.b},
$S:z+4}
A.bQn.prototype={
$1(d){return d.length!==0},
$S:3}
A.bTm.prototype={
$1(d){return!C.b.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bT4.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bUg.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.b.W(B.C(d,w," "))},
$S:25}
A.bUf.prototype={
$1(d){return this.a.$1(C.b.F(A.Dy(d),$.cVW(),""))},
$S:25}
A.bUe.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bC(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ap(w,2)
else{v=v[0]
v.toString}return v},
$S:1224}
A.bTn.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bTo.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bTp.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bTq.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bTr.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bTs.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bTD.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bTO.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bTZ.prototype={
$1(d){var w=$.cVK(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bU9.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUa.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUb.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bUc.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bUd.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bTt.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bTu.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bTv.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bC(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bC(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.b.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bTw.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bTx.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bTy.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bC(u)
w=v[2]
w.toString
if(u>A.iu(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bTz.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u<A.bC(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bTA.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u<A.bC(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bTB.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bTC.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bTE.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bTF.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dF(A.de(v).a).length!==0){v=w[2]
v.toString
v=A.dF(A.de(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bTG.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bTH.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bTI.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bTJ.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bTK.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bTL.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bTM.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bTN.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bTP.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bTQ.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u>A.bC(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bTR.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bTS.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bTT.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bTU.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bTV.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bTW.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bTX.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bTY.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bU_.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bU0.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bU1.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bU2.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ap(A.bC(w)/2,2)},
$S:0}
A.bU3.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bU4.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bU5.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bU6.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bU7.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bU8.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ap(A.bC(w)/2,2)},
$S:0}
A.bTl.prototype={
$2(d,e){return d+" "+C.h.ap(e,2)},
$S:1225}
A.bTk.prototype={
$1(d){var w=this.a
return w.gRv().j(0,d)?w.iW(d):null},
$S:75}
A.bT5.prototype={
$1(d){return C.b.W(d).length!==0},
$S:3}
A.bTj.prototype={
$2(d,e){var w
d.db=null
d.db=d.aS()
d.bo(e)
w=this.a
w.bk=w.aY=w.bg=""
return new B.H(this.b,C.j,B.aG([d],x.a))},
$S:1226}
A.bT6.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bT7.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bT9.prototype={
$1(d){return!d.e},
$S:2}
A.bTa.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bTb.prototype={
$1(d){return d.b===C.c.gE(this.a)+d.a},
$S:296}
A.bTc.prototype={
$1(d){return d.b.test(this.a)},
$S:81}
A.bTh.prototype={
$1(d){var w=this.a
return B.aA(new B.n(w,new A.bTi(C.b.W(d).toLowerCase()),B.y(w).i("n<1>")))},
$S:131}
A.bTi.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.c.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bTd.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bTe.prototype={
$1(d){return d.y!=null},
$S:2}
A.bTf.prototype={
$1(d){return d.y},
$S:1227}
A.bTg.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bT8.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:31}
A.bUW.prototype={
$1(d){return d.b.test(this.a)},
$S:81}
A.bV4.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.bV5.prototype={
$1(d){return d.a},
$S:1228}
A.bV6.prototype={
$2(d,e){return e},
$S:21}
A.bUl.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bUH.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.d7(B.C(d,w,""))
return w==null?0:w},
$S:65}
A.bUo.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bUp.prototype={
$1(d){return d<J.aC(this.a)},
$S:17}
A.bUq.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:31}
A.bUz.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bUm.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a_(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1229}
A.bUn.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.q)(d),++v){u=d[v]
u.db=null
u.db=u.aS()
e.$1(u)}w=this.a
w.bk=w.aY=w.bg=""
return new B.H(this.b,C.j,B.bu(d,x.a))},
$S:1230}
A.bUA.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bUB.prototype={
$1(d){return d.e},
$S:2}
A.bUC.prototype={
$1(d){return d.fu(this.a)},
$S:9}
A.bUD.prototype={
$1(d){return d.e=!1},
$S:9}
A.bUE.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bUF.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bUI.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.c.h5(w)
return C.c.hf(w)},
$S:37}
A.bUG.prototype={
$1(d){var w=this.a
return d.bo((C.e.S(w,10)*10+C.e.a8(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bUr.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bUs.prototype={
$1(d){return d.fu(this.a)},
$S:9}
A.bUt.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.l0(w)},
$S:9}
A.bUu.prototype={
$1(d){return d.e=!1},
$S:9}
A.bUv.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bUw.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.Dz(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bUx.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bUy.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bV9.prototype={
$1(d){return C.c.B(this.a,new A.bVa(d))},
$S:3}
A.bVa.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bV7.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bV8.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bV0.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bV1.prototype={
$1(d){return d.e},
$S:2}
A.bV2.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bV3.prototype={
$1(d){return d.e},
$S:2}
A.bUJ.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bk(this.a,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bW(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aX())
r=s.a
q=s.b
p.push(A.AA(q,t.mp[r])?q:t.mp[r])}return p},
$S:262}
A.bUK.prototype={
$1(d){return A.NP(d,this.a)},
$S:2}
A.bUL.prototype={
$1(d){return d.e},
$S:2}
A.bUM.prototype={
$1(d){return A.NP(d,this.a)},
$S:2}
A.bUX.prototype={
$1(d){return d.length>2},
$S:3}
A.bUY.prototype={
$1(d){var w=this.a
return C.c.B(C.b.c5(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gba(w))},
$S:2}
A.bUZ.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.bV_.prototype={
$1(d){return d.e},
$S:2}
A.bUU.prototype={
$1(d){return C.b.W(C.b.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:25}
A.bUV.prototype={
$1(d){return d.length!==0},
$S:3}
A.bUT.prototype={
$1(d){return C.c.B(this.a,new A.bUS(d))},
$S:3}
A.bUS.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bUO.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.av(B.N(v),B.X(v),B.ak(v),0,0,0,0)}d.bo(C.h.a7(e/f))
v=B.av(B.N(u),B.X(u)+f,B.ak(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f2(C.aT,1,u,v,w===!0)},
$S:1231}
A.bUN.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bUR.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aS()
v.bo(Math.abs(v.a)*d)
w=this.b
w.bk=w.aY=w.bg=""
return new B.H(this.c,C.j,B.aG([v],x.a))},
$S:458}
A.bUP.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bUQ.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.c2X.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c2Y.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.b.W(u))
return" "},
$S:0}
A.c2_.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c20.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c21.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c2c.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2n.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c2y.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c2J.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.b.bM(v,"off")){v=B.b("\\d",!1,!1)
w=C.b.N(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c2S.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c2T.prototype={
$1(d){var w=this.a,v=w.y,u=D.km.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c2U.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c2V.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c22.prototype={
$1(d){},
$S:10}
A.c23.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c24.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c25.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c26.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bC(C.b.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c27.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c28.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c29.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2a.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2b.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2d.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2e.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.km.h(0,u[1])
u.toString
u=1/u}else{u=D.km.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c2f.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c2g.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c2h.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2i.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iu(C.b.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c2j.prototype={
$1(d){},
$S:10}
A.c2k.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2l.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2m.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2o.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iu(C.b.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bC(C.b.F(q,B.b(s,!1,!1),""))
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
t.a.d=A.bC(C.b.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bC(C.b.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bC(C.b.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c2p.prototype={
$1(d){},
$S:10}
A.c2q.prototype={
$1(d){},
$S:10}
A.c2r.prototype={
$1(d){},
$S:10}
A.c2s.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2t.prototype={
$1(d){},
$S:10}
A.c2u.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2v.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2w.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2x.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2z.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bC(C.b.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c2A.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c2B.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.km.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c2C.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iu(C.b.W(v))+1
w.Q=!0},
$S:10}
A.c2D.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c2E.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.b.c5(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c1Z(),B.y(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c1Z.prototype={
$1(d){return!D.exK.j(0,d)},
$S:3}
A.c2F.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c2G.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iu(C.b.W(w))},
$S:10}
A.c2H.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c2I.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iu(C.b.W(w))}},
$S:10}
A.c2K.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iu(C.b.W(w))}},
$S:10}
A.c2L.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iu(C.b.W(v))+1}return w.z=v},
$S:10}
A.c2M.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c2N.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iu(C.b.W(v))+1}return w.z=v},
$S:10}
A.c2O.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c2P.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c2Q.prototype={
$1(d){},
$S:10}
A.c2R.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c2W.prototype={
$1(d){return A.ja(this.a,C.h.ap(d,d===C.h.jA(d)?0:2))},
$S:4}
A.aFX.prototype={
$1(d){var w=d.a
if(w!==D.bS)w=w===D.ai&&$.iM().j(0,d.c)&&w!==D.Y
else w=!0
return w},
$S:z+0}
A.aG7.prototype={
$1(d){return d.b},
$S:z+4}
A.aG8.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aG9.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aGU.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGV.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aGW.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aGw.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:31}
A.aGx.prototype={
$1(d){return d===C.c.gG(this.a)&&!d.e},
$S:2}
A.aGz.prototype={
$1(d){return d.b.test(this.a)},
$S:81}
A.aGA.prototype={
$1(d){return J.ds(this.a.a,new A.aGy(d))},
$S:2}
A.aGy.prototype={
$1(d){return A.AA(this.a,d)},
$S:2}
A.aGB.prototype={
$1(d){var w=this.a
return C.c.B(B.c(d.c.toLowerCase().split(" "),x.s),w.gba(w))},
$S:2}
A.aGa.prototype={
$1(d){return A.AA(d,this.a)},
$S:2}
A.aGb.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:81}
A.aGc.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.de(t).a
if(w.length!==1||C.c.gT(w).a!==D.Y){u=u[0]
u.toString
return u}v=C.c.gT(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ap(v.d/100,2):v.e)},
$S:0}
A.aGd.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aGe.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aGD.prototype={
$1(d){return d>=this.a||!J.co(this.b,d).e},
$S:17}
A.aGQ.prototype={
$1(d){var w=this.a
w.bk=w.aY=""
return new B.H(this.b,C.j,d)},
$S:1233}
A.aGE.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGF.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aGR.prototype={
$1(d){var w=A.de(d).a,v=B.y(w)
return B.a0(new B.ec(new B.n(w,new A.aGS(),v.i("n<1>")),new A.aGT(),v.i("ec<1,x>")))},
$S:271}
A.aGS.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aGT.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aGI.prototype={
$1(d){return J.co(this.a,d)},
$S:1234}
A.aGJ.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aGK.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aGL.prototype={
$2(d,e){return d-Math.abs(J.co(this.a,e).a)},
$S:21}
A.aGM.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aGC.prototype={
$1(d){return Math.abs(J.co(this.a.a,d).a)},
$S:26}
A.aGN.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aGO.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGP.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:21}
A.aGG.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:21}
A.aGH.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:21}
A.aFY.prototype={
$1(d){return A.AA(d.b,this.a.d5[d.a])},
$S:28}
A.aFZ.prototype={
$1(d){return A.AA(d,this.a)},
$S:2}
A.aG_.prototype={
$1(d){return A.AA(d.b,this.a.cX[d.a])},
$S:28}
A.aG0.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aG1.prototype={
$1(d){return d.dy},
$S:2}
A.aG2.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aG3.prototype={
$1(d){return d.dy},
$S:2}
A.aG4.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aG5.prototype={
$1(d){return A.NP(d,this.a)},
$S:2}
A.aG6.prototype={
$1(d){return A.AA(d,this.a)},
$S:2}
A.aFW.prototype={
$1(d){var w
if(d.a===D.ai){w=$.iM().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aGg.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aGh.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.Y)if(w!==D.bS)w=w===D.ai&&$.iM().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aGi.prototype={
$1(d){return d.e},
$S:2}
A.aGo.prototype={
$1(d){return d.e},
$S:2}
A.aGp.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aGq.prototype={
$1(d){return d.e},
$S:2}
A.aGr.prototype={
$1(d){return d.e},
$S:2}
A.aGs.prototype={
$1(d){return d.dy},
$S:2}
A.aGf.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bk(d,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bW(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aX())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:117}
A.aGt.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aGu.prototype={
$1(d){return d.e},
$S:2}
A.aGv.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.NP(d,w.a)||A.NP(d,w.b)}else w=!1
return w},
$S:2}
A.aGj.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aGk.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aGl.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aGm.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.Y)if(w!==D.bS)w=w===D.ai&&$.iM().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aGn.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.ctE.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.aDu.prototype={
$1(d){return d.glq()},
$S:z+4}
A.aDs.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aDt.prototype={
$2(d,e){return d+e.glq().length+1},
$S:z+26}
A.cqd.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.yL.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fn.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fn.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:334}
A.cqc.prototype={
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
$S:334}
A.ctI.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.C(v,d,e)},
$S:159}
A.ctJ.prototype={
$1(d){return D.fn.ac(d)||D.yL.ac(d)||d==="hundred"},
$S:3}
A.crr.prototype={
$1(d){return new A.bt(D.Y,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.crc.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:37}
A.crl.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.Y}else w=!1
return w},
$S:17}
A.crb.prototype={
$1(d){return d.a===D.Y},
$S:z+0}
A.ctG.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.ctH(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.ctH.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.b.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.q)(w),++s){r=w[s]
q=C.b.bK(r,":")
p=C.b.N(r,0,q).split("=")
o=B.c([],t)
for(n=C.b.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oA(o,B.cA(C.b.W(p[1])),e)
for(o=C.b.a5(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.b.W(o[l])
if(m.length!==0)u.cH(m,new A.ctF(j))}}},
$S:403}
A.ctF.prototype={
$0(){return this.a},
$S:z+29}
A.cty.prototype={
$2(d,e){return C.b.b5(" ",e).gt(0)+1>d?C.b.b5(" ",e).gt(0)+1:d},
$S:152};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"d7v","dQD",30)
w(A,"e6I","e46",5)
v(A.FJ.prototype,"gGx","cQ",23)
w(A,"e6K","dYD",5)
w(A,"e6J","dYB",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iR,[A.ct1,A.ctt,A.ct8,A.ctr,A.ctp,A.ctq,A.co8,A.cod,A.coi,A.cmh,A.co_,A.coh,A.ctv,A.ctw,A.ctx,A.aEz,A.aEJ,A.aEK,A.aEL,A.aEC,A.aED,A.aEE,A.aEF,A.aEH,A.aEI,A.aEG,A.aEA,A.aEB,A.ctz,A.ctA,A.ctB,A.ctC,A.ctD,A.aEU,A.aEV,A.aF0,A.aEW,A.aEX,A.aEY,A.aEZ,A.aF_,A.aER,A.aES,A.aET,A.aEO,A.aEP,A.c0p,A.c0n,A.c0o,A.c0q,A.c0j,A.c0k,A.c0i,A.c0g,A.c0l,A.c0m,A.c0h,A.c1b,A.c1c,A.c10,A.c11,A.c15,A.c17,A.c_5,A.c_6,A.c1e,A.c1f,A.c1g,A.c1h,A.c1i,A.bYX,A.bYY,A.c_d,A.c_8,A.c_9,A.c_a,A.c_b,A.c_c,A.c_L,A.c09,A.c0a,A.c08,A.c0e,A.c0f,A.c_y,A.c_r,A.c_s,A.c_H,A.c_J,A.bZX,A.bZW,A.bZV,A.bZe,A.bZf,A.bZg,A.bZr,A.bZs,A.bZt,A.bZu,A.bZw,A.bZd,A.bZv,A.bZx,A.c_Y,A.c_Z,A.c0_,A.c00,A.bZ0,A.bZ1,A.bZ2,A.bZ4,A.bZ5,A.c_7,A.c0D,A.c0E,A.c0F,A.c0s,A.c0t,A.c0B,A.c0C,A.c0v,A.c0w,A.c0x,A.c0y,A.c0z,A.c0A,A.c0r,A.bZc,A.bZG,A.bZH,A.bZI,A.bZN,A.bZO,A.bZP,A.bZQ,A.bZR,A.c0J,A.c0K,A.c_W,A.c0W,A.c0X,A.c0Z,A.c0L,A.c0M,A.c0N,A.c0O,A.c0P,A.bBM,A.bBa,A.bBb,A.bBd,A.bBq,A.bBr,A.bBs,A.bBD,A.bBE,A.bBF,A.bBG,A.bBH,A.bBI,A.bBJ,A.bBK,A.bBt,A.bB8,A.bAN,A.bAO,A.bAP,A.bAZ,A.bB_,A.bB0,A.bB1,A.bB2,A.bB3,A.bB4,A.bBm,A.bBn,A.bDz,A.bDA,A.bDL,A.bDT,A.bE0,A.bE2,A.bDU,A.bDV,A.bE1,A.bDW,A.bDX,A.bDY,A.bDZ,A.bDB,A.bDC,A.bDD,A.bDE,A.bDF,A.bDG,A.bDH,A.bDI,A.bDJ,A.bDK,A.bDM,A.bDN,A.bDO,A.bDP,A.bDQ,A.bDR,A.bDS,A.bEu,A.bEk,A.bEl,A.bEj,A.bEo,A.bEp,A.bEi,A.bEh,A.bDx,A.bDg,A.bDh,A.bDi,A.bDp,A.bDq,A.bDr,A.bDs,A.bDt,A.bDv,A.bDw,A.bDj,A.bDk,A.bDl,A.bDm,A.bDn,A.bDo,A.bE3,A.bE4,A.bE5,A.bE9,A.bEa,A.bEb,A.bEc,A.bEd,A.bEe,A.bEf,A.bEg,A.bE7,A.bE8,A.bEN,A.bEO,A.bEz,A.bEy,A.bEx,A.bEw,A.bEJ,A.bEv,A.aFL,A.aFM,A.aFS,A.aFD,A.aFC,A.aFN,A.aFO,A.aFH,A.aFT,A.aFU,A.aFQ,A.aFP,A.aFI,A.aFJ,A.aFK,A.aFA,A.aFB,A.bQn,A.bTm,A.bT4,A.bUg,A.bUf,A.bTn,A.bTo,A.bTp,A.bTq,A.bTr,A.bTs,A.bTD,A.bTO,A.bTZ,A.bU9,A.bUa,A.bUb,A.bUc,A.bUd,A.bTt,A.bTu,A.bTv,A.bTw,A.bTx,A.bTy,A.bTz,A.bTA,A.bTB,A.bTC,A.bTE,A.bTF,A.bTG,A.bTH,A.bTI,A.bTJ,A.bTK,A.bTL,A.bTM,A.bTN,A.bTP,A.bTQ,A.bTR,A.bTS,A.bTT,A.bTU,A.bTV,A.bTW,A.bTX,A.bTY,A.bU_,A.bU0,A.bU1,A.bU2,A.bU3,A.bU4,A.bU5,A.bU6,A.bU7,A.bU8,A.bTk,A.bT5,A.bT6,A.bT7,A.bT9,A.bTa,A.bTb,A.bTc,A.bTh,A.bTi,A.bTd,A.bTe,A.bTf,A.bTg,A.bUW,A.bV4,A.bV5,A.bUl,A.bUH,A.bUo,A.bUp,A.bUz,A.bUm,A.bUA,A.bUB,A.bUC,A.bUD,A.bUE,A.bUF,A.bUI,A.bUG,A.bUr,A.bUs,A.bUt,A.bUu,A.bUv,A.bUw,A.bUx,A.bUy,A.bV9,A.bVa,A.bV7,A.bV8,A.bV0,A.bV1,A.bV2,A.bV3,A.bUK,A.bUL,A.bUM,A.bUX,A.bUY,A.bUZ,A.bV_,A.bUU,A.bUV,A.bUT,A.bUS,A.bUO,A.bUN,A.bUR,A.bUP,A.bUQ,A.c2X,A.c2Y,A.c2_,A.c20,A.c21,A.c2c,A.c2n,A.c2y,A.c2J,A.c2S,A.c2T,A.c2U,A.c2V,A.c22,A.c23,A.c24,A.c25,A.c26,A.c27,A.c28,A.c29,A.c2a,A.c2b,A.c2d,A.c2e,A.c2f,A.c2g,A.c2h,A.c2i,A.c2j,A.c2k,A.c2l,A.c2m,A.c2o,A.c2p,A.c2q,A.c2r,A.c2s,A.c2t,A.c2u,A.c2v,A.c2w,A.c2x,A.c2z,A.c2A,A.c2B,A.c2C,A.c2D,A.c2E,A.c1Z,A.c2F,A.c2G,A.c2H,A.c2I,A.c2K,A.c2L,A.c2M,A.c2N,A.c2O,A.c2P,A.c2Q,A.c2R,A.c2W,A.aFX,A.aG7,A.aG8,A.aGU,A.aGV,A.aGW,A.aGx,A.aGz,A.aGA,A.aGy,A.aGB,A.aGa,A.aGb,A.aGc,A.aGd,A.aGe,A.aGD,A.aGQ,A.aGE,A.aGF,A.aGR,A.aGS,A.aGT,A.aGI,A.aGJ,A.aGK,A.aGM,A.aGC,A.aGN,A.aGO,A.aFY,A.aFZ,A.aG_,A.aG0,A.aG1,A.aG2,A.aG3,A.aG4,A.aG5,A.aG6,A.aFW,A.aGg,A.aGh,A.aGi,A.aGo,A.aGp,A.aGq,A.aGr,A.aGs,A.aGf,A.aGt,A.aGu,A.aGv,A.aGj,A.aGk,A.aGl,A.aGm,A.aGn,A.ctE,A.aDu,A.aDs,A.ctJ,A.crr,A.crc,A.crl,A.crb])
w(B.lF,[A.cts,A.ct2,A.ct3,A.ct4,A.ctf,A.cti,A.ctj,A.ctk,A.ctl,A.ctm,A.ctn,A.cto,A.ct5,A.ct6,A.ct7,A.ct9,A.cta,A.ctb,A.ctc,A.ctd,A.cte,A.ctg,A.cth,A.coo,A.cmu,A.cmv,A.cmw,A.cmH,A.cmS,A.cn2,A.cnd,A.cno,A.cnz,A.cnK,A.cnU,A.cmx,A.cmg,A.cmy,A.cmz,A.cmf,A.cnV,A.cmA,A.cmB,A.cmC,A.aEN,A.aEQ,A.c18,A.c_f,A.c_g,A.c_h,A.c_j,A.c_k,A.c_l,A.c_m,A.c_N,A.c0b,A.c0c,A.c0d,A.c_z,A.c_A,A.c_u,A.c_w,A.c_x,A.c_B,A.c_C,A.c_D,A.bZY,A.bZZ,A.c__,A.c_0,A.c0u,A.bB9,A.bBc,A.bBe,A.bDy,A.bE_,A.bEm,A.bEn,A.bEq,A.bEr,A.bEs,A.bEt,A.bDu,A.bE6,A.bEM,A.bEA,A.bEB,A.bEC,A.bEE,A.bEF,A.bEG,A.bEH,A.bEI,A.bEK,A.bEL,A.bED,A.aFG,A.aFE,A.aFR,A.bUe,A.bTl,A.bTj,A.bT8,A.bV6,A.bUq,A.bUn,A.aG9,A.aGw,A.aGL,A.aGP,A.aGG,A.aGH,A.aDt,A.ctI,A.ctH,A.cty])
w(B.ar,[A.pU,A.Do,A.aEy,A.aEM,A.apg,A.kk,A.yO,A.c1Y,A.bt,A.pS,A.oA])
w(B.nB,[A.chx,A.aFF,A.bUJ,A.cqd,A.cqc,A.ctG,A.ctF])
v(A.FJ,E.q4)
v(A.NO,E.p6)
v(A.rN,B.yQ)})()
B.wd(b.typeUniverse,JSON.parse('{"FJ":{"q4":[]},"NO":{"p6":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))"}
var x=(function rtii(){var w=B.a4
return{w:w("V<i,i>"),I:w("V<i,l>"),M:w("aa<i>"),F:w("bt"),e:w("oA"),U:w("G<bt>"),k:w("G<pU>"),g:w("G<z<bt>>"),R:w("G<aJ>"),O:w("G<cs>"),l:w("G<+(d1,i)>"),o:w("G<+(i,cs)>"),m:w("G<+(i,l)>"),c:w("G<+(x,z<l>)>"),f:w("G<+(l,i)>"),A:w("G<+(l,l,aJ)>"),s:w("G<i>"),u:w("G<t>"),t:w("G<l>"),q:w("G<i?>"),B:w("q4"),v:w("bF<i,w_>"),C:w("at<i,i>"),X:w("hS<i>"),a:w("aJ"),d:w("cx"),N:w("i"),i:w("n<aJ>"),p:w("n<cs>"),D:w("i9<i>"),V:w("x"),S:w("l"),T:w("i?"),H:w("ee")}})();(function constants(){var w=a.makeConstList
D.ai=new A.rN(0,"word")
D.ak1=new A.bt(D.ai,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bS=new A.rN(2,"sep")
D.EP=new A.bt(D.bS,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.us=new A.bt(D.ai,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.EQ=new A.bt(D.ai,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.ak3=new A.bt(D.ai,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fg=new A.rN(3,"fix")
D.ak4=new A.bt(D.fg,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.ER=new A.bt(D.ai,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.ak5=new A.bt(D.ai,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.ES=new A.bt(D.ai,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.ak6=new A.bt(D.ai,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.Y=new A.rN(1,"num")
D.dO=new A.rN(4,"date")
D.iG=new A.rN(5,"rhythm")
D.xI=new A.rN(6,"pot")
D.dP=new A.rN(7,"cat")
D.cKX=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cIq=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.erZ=new B.aN("account_balance_rounded",D.cKX,D.cIq)
D.cXd=w(["bargeld","bar","cash","wallet"],x.s)
D.czT=w(["cash","wallet","cash wallet","in hand"],x.s)
D.esQ=new B.aN("mdi_cash",D.cXd,D.czT)
D.cZp=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cQc=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.esp=new B.aN("",D.cZp,D.cQc)
D.cWT=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.erS=new B.aN("",K.m6,D.cWT)
D.cx7=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.csz=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.esl=new B.aN("",D.cx7,D.csz)
D.dak=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cRV=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.esx=new B.aN("",D.dak,D.cRV)
D.cxm=w([D.erZ,D.esQ,D.esp,D.erS,D.esl,D.esx],B.a4("G<+(i,z<i>,z<i>)>"))
D.ak2=new A.bt(D.ai,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cFm=w([D.us,D.ak2,D.EQ],x.U)
D.cg=w([],x.U)
D.Nn=w([],x.u)
D.NG=w(["first","second","third","fourth"],x.s)
D.ak7=new A.bt(D.ai,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.d9V=w([D.ak7],x.U)
D.dHM={half:0,third:1,quarter:2,fifth:3}
D.km=new B.V(D.dHM,[2,3,4,5],x.I)
D.dKw={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dzU=new B.V(D.dKw,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.w)
D.dH_={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fn=new B.V(D.dH_,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dIM={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dAH=new B.V(D.dIM,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.w)
D.dKZ={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h5=new B.V(D.dKZ,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dGV={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.yL=new B.V(D.dGV,[20,30,40,40,50,60,70,80,90],x.I)
D.dKk={two:0,three:1}
D.dAQ=new B.V(D.dKk,[2,3],x.I)
D.dGQ={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dCk=new B.V(D.dGQ,[10,15,20,30,40,50,10,5,100],x.I)
D.dJf={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.VC=new B.V(D.dJf,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dG0={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dCJ=new B.V(D.dG0,["Lidl","Target","Shell","Subway","Asda"],x.w)
D.dJr={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.VJ=new B.V(D.dJr,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dHd={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.yQ=new B.V(D.dHd,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.w)
D.dFu={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kr=new B.V(D.dFu,[1,2,3,4,5,6,7],x.I)
D.dFW={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.q2=new B.V(D.dFW,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dJV={h:0,t:1,q:2,fo:3,fi:4}
D.VP=new B.V(D.dJV,[2,3,4,4,5],x.I)
D.dHt={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dDd=new B.V(D.dHt,[G.kL,G.kM,G.kK,G.f_,G.kJ,G.kI,G.kN,G.f_],B.a4("V<i,+(dZ,l)>"))
D.dGW={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.VS=new B.V(D.dGW,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dIw={two:0,three:1,four:2}
D.dDo=new B.V(D.dIw,[2,3,4],x.I)
D.dWy=new B.d("every month","")
D.dWF=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e1r=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.e3l=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.e3t=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.e4P=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.e5x=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.e5V=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.e8Q=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ea4=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.ecP=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.ecU=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.edN=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.edR=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.eft=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.efO=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.egv=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.eha=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.ekI=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.epO=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eqO=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dIX={"":0,and:1,my:2,the:3}
D.exK=new B.aa(D.dIX,4,x.M)
D.dK3={it:0,that:1,this:2,one:3,first:4,second:5}
D.exN=new B.aa(D.dK3,6,x.M)
D.dJa={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.exT=new B.aa(D.dJa,14,B.a4("aa<ar?>"))
D.dK9={savings:0,gov:1}
D.eyc=new B.aa(D.dK9,2,x.M)
D.dHc={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eyl=new B.aa(D.dHc,11,x.M)
D.dHo={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.ez3=new B.aa(D.dHo,7,x.M)
D.dGM={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eze=new B.aa(D.dGM,35,x.M)
D.ezA=new B.eA([5,10,20,50,100,200],B.a4("eA<l>"))
D.dGt={says:0,said:1,thinks:2,remembers:3}
D.eAb=new B.aa(D.dGt,4,x.M)
D.dG5={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eAi=new B.aa(D.dG5,30,x.M)
D.dKD={cash:0,paypal:1,savings:2}
D.eAp=new B.aa(D.dKD,3,x.M)
D.dK7={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eAw=new B.aa(D.dK7,11,x.M)})();(function staticFields(){$.e2M=B.D(x.N,B.a4("oA?"))
$.d7t=!1
$.w2=!1
$.cQs=!1
$.d41=B.D(x.N,B.a4("d1"))
$.dQU=B.aG(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eOB","awc",()=>{var v=D.h5.gci()
return"(?:"+v.aa(v,"|")+")"})
w($,"eOb","dFu",()=>{var v,u,t,s=B.c([],B.a4("G<bP<i,oA>>"))
for(v=$.Er().gdn(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.b.j(t," "))s.push(u)}return s})
w($,"eLf","dD1",()=>{var v=B.a4("G<Do>")
return B.bw(["pets",B.c([A.o6("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.o6("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.o6("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.o6("Birds","birds?|v\xf6gel","bird"),A.o6("Fish","fish|aquarium|fische","fish|aquarium")],v),"car",B.c([A.o6("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.o6("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.o6("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.o6("Parking","parking|parken","park")],v),"transit",B.c([A.o6("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.o6("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.o6("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.o6("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.o6("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a4("z<Do>"))})
w($,"eI_","dA8",()=>{var v,u,t=B.c([],x.l)
for(v=D.dzU.gdn(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"eRd","dI8",()=>{var v,u,t=B.c([],x.l)
for(v=D.dCJ.gdn(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"eSR","dJA",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"eUz","dL9",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eIO","dAT",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eM5","dDL",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"ePd","dGh",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"ePM","dGN",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"ecb","avz",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.cXh().gdn().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.avA().ac(t)&&!D.yQ.ac(t)&&t!=="bucks")r.q(0,t,u.b)}r.q(0,"franc",s)
r.q(0,"swiss franc",s)
r.q(0,"swiss franks",s)
r.q(0,"franken",s)
r.q(0,"zlotties","PLN")
r.q(0,"z\u0142","PLN")
r.q(0,"korunas","CZK")
r.q(0,"koruny","CZK")
r.q(0,"k\u010d","CZK")
r.q(0,"norwegian kroner","NOK")
r.q(0,"swedish kroner","SEK")
r.q(0,"kronor","SEK")
r.q(0,"krona","SEK")
r.q(0,"crowns","kr")
r.q(0,"kr","kr")
return r})
w($,"ecf","avA",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.cXh().gdn().gH(0);v.k();){u=v.gu()
t=u.a
if(C.b.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.q(0,t,u.b)}return s})
w($,"ec7","avy",()=>{var v=B.d_L(D.yQ.gci(),!0,x.N)
C.c.C(v,$.avz().gci())
return A.cNj(v)})
w($,"ece","cT6",()=>A.x1("(?<![a-z])("+A.cNj($.avA().gci())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ec6","d9P",()=>A.x1("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cNj($.avA().gci())+")(?!\\d)"))
w($,"ecd","d9U",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"ecg","cT7",()=>{var v=$.avy()
return A.x1("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"ec9","d9R",()=>A.x1("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eca","d9S",()=>A.x1("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"ech","d9V",()=>A.x1("^\\s+(?:of\\s)"))
w($,"ec8","d9Q",()=>A.x1("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.avy()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"ecc","d9T",()=>A.x1("^\\W*("+$.avy()+")\\s(\\d\\d)\\W*$"))
w($,"ecj","d9X",()=>{var v=D.q2.gci()
return v.aa(v,"|")})
w($,"eci","d9W",()=>{var v=$.d9X()
return A.x1("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.avy()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eGP","dzb",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eGT","dze",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eGR","dzd",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eGJ","dz6",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eGU","dzf",()=>A.zb("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eGQ","dzc",()=>A.zb("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eGB","dz0",()=>A.zb("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eGL","dz8",()=>A.zb("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eGO","dza",()=>A.zb("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eGG","dz3",()=>A.zb("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eGI","dz5",()=>A.zb("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eGM","dz9",()=>A.zb("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eGE","dz2",()=>A.zb("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eGK","dz7",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eGN","a1F",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eGF","cLQ",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eGV","dzg",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eGD","cW0",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eGS","cW1",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eGH","dz4",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eGC","dz1",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"ezZ","dt1",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eA_","aw1",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eA0","cLK",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eA7","cVx",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eA8","dt8",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"ecn","d9Y",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eAx","dtm",()=>C.c.aV(C.b.c5("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bQn()).im(0))
w($,"eAt","dti",()=>A.A("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eAs","dth",()=>A.A("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eAz","dto",()=>A.A("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eAw","dtl",()=>A.A("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eAv","dtk",()=>A.A("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eAu","dtj",()=>A.A("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eAy","dtn",()=>A.A("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eB9","dtZ",()=>A.A("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eDi","dvZ",()=>A.A("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eAV","dtK",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBF","dus",()=>A.A("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eE6","dwL",()=>A.A("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eB6","dtW",()=>A.A("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eC1","duN",()=>A.A("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eCA","dvi",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eDu","dw9",()=>A.A("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eDt","dw8",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eAQ","dtF",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eBQ","duC",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eEe","dwT",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eDW","dwB",()=>A.A("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eBk","du8",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eBa","du_",()=>A.A("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eCg","cVL",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eDf","dvW",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEh","dwW",()=>A.A("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eDj","dw_",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCn","dv6",()=>A.A("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eEs","dx6",()=>A.A("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eE8","dwN",()=>A.A("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCP","dvv",()=>A.A("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eBe","du3",()=>A.A("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eBh","du6",()=>A.A("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eBG","dut",()=>A.A("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eDS","dwx",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eDr","dw6",()=>A.A("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eDs","dw7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eBs","dug",()=>A.A("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eCy","dvh",()=>A.A("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eC5","duR",()=>A.A("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eBy","dum",()=>A.A("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eDx","dwc",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eD6","dvN",()=>A.A("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eEt","dx7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eEr","dx5",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eBn","dub",()=>A.A("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eC8","duU",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eE3","dwI",()=>A.A("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eCu","dvd",()=>A.A("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eBq","due",()=>A.A("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eAJ","dty",()=>A.A("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eB7","dtX",()=>A.A("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBS","duE",()=>A.A("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eDJ","dwo",()=>A.A(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eDE","dwj",()=>A.A("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eBu","dui",()=>A.A("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eCi","dv1",()=>A.A("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eEp","dx3",()=>A.A("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eAN","dtC",()=>A.A("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eDg","dvX",()=>A.A("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eCG","dvn",()=>A.A("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eCc","duY",()=>A.A("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eAY","dtN",()=>A.A("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eDK","dwp",()=>A.A("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eCJ","dvq",()=>A.A("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eEk","dwZ",()=>A.A("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eCp","dv8",()=>A.A("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCm","dv5",()=>A.A("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eE_","dwF",()=>A.A("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eEw","dxa",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eDe","dvV",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eCe","duZ",()=>A.A("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eBf","du4",()=>A.A("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eC3","duP",()=>A.A("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eD3","dvK",()=>A.A("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eDa","dvR",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eDC","dwh",()=>A.A("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eBB","duo",()=>A.A("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eCE","dvm",()=>A.A("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eC0","duM",()=>A.A("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eDZ","dwE",()=>A.A("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eEo","dx2",()=>A.A("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eEn","dx1",()=>A.A("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eAW","dtL",()=>A.A("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eC9","duV",()=>A.A("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eCh","dv0",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.A("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.A("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.l)})
w($,"eC6","duS",()=>A.A("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eC4","duQ",()=>A.A("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eCz","cVM",()=>B.c([A.A("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.A("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.A("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.A("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.A("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.A("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.A("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.A("\\b\\d (?:nil|to nothing|all)\\W*$"),A.A("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.A("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.A("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.A("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.A("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.A("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.A("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.A("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.A("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.A("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.A("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.A("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.A("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.A("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.A("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.A("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.A("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.A("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.A("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.A("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.A("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.A("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.A("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a4("G<d1>")))
w($,"eB2","dtS",()=>B.c([A.A("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.A("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.A("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.A("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.A("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.A("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.A("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.A("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.A("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.A("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a4("G<d1>")))
w($,"eC2","duO",()=>A.A("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eCT","dvz",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDd","dvU",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eEm","dx0",()=>A.A("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eD5","dvM",()=>A.A("\\b(?:each|per|a head|apiece)\\b"))
w($,"eBL","dux",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCx","dvg",()=>A.A("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eAF","dtu",()=>A.A("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eCj","dv2",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eE4","dwJ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eDk","dw0",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eEf","dwU",()=>A.A("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEy","dxc",()=>A.A("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eEx","dxb",()=>A.A("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eEq","dx4",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eEu","dx8",()=>A.A("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDF","dwk",()=>A.A("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eDP","dwu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eBX","duI",()=>A.A("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eDG","dwl",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eBJ","cVI",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eBE","dur",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eBd","du2",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eCs","dvb",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDR","dww",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEg","dwV",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE1","dwG",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eEj","dwY",()=>A.A("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eBl","du9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eBi","du7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEl","dx_",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eAC","dtr",()=>A.A("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eCq","dv9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCr","dva",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eDT","dwy",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eCo","dv7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eAG","dtv",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eDO","dwt",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eCV","dvB",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eDn","cVP",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDl","dw1",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eDH","dwm",()=>A.A("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eDb","dvS",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eDh","dvY",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eDX","dwC",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eCw","dvf",()=>A.A("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eCR","dvx",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eCO","dvu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eDo","dw3",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBx","dul",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eD4","dvL",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eAA","dtp",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eAI","dtx",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eC7","duT",()=>A.A("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eB8","dtY",()=>A.A("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eAM","dtB",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eBM","duy",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eDy","dwd",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBW","cVJ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE0","cVQ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eAR","dtG",()=>A.A("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eAO","dtD",()=>A.A("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eCa","duW",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eBz","cVH",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eEd","dwS",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eDY","dwD",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEc","dwR",()=>A.A("^(?:electric|gas|heating|power|energy)"))
w($,"eAH","dtw",()=>A.A("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBC","dup",()=>A.A("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eCF","cVN",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eAS","dtH",()=>A.A("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eCB","dvj",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eBw","duk",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eBA","dun",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eEi","dwX",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eCD","dvl",()=>A.A("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eBY","duJ",()=>A.A("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eDv","dwa",()=>A.A("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eBm","dua",()=>A.A("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eD8","dvP",()=>A.A("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eCM","cVO",()=>A.A("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eCf","dv_",()=>A.A("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eAE","dtt",()=>A.A("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eAL","dtA",()=>A.A("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eCW","dvC",()=>A.A("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eC_","duL",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eAK","dtz",()=>A.A("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eBj","cVG",()=>A.A("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eDU","dwz",()=>A.A("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eAZ","dtO",()=>A.A("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eBb","du0",()=>A.A("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eBc","du1",()=>A.A("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eDc","dvT",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eD0","dvH",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eCZ","dvF",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eCQ","dvw",()=>A.A("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eBI","duv",()=>A.A("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBK","duw",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eEv","dx9",()=>A.A("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eCC","dvk",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eDN","dws",()=>A.A("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eAB","dtq",()=>A.A("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eCN","dvt",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eB5","dtV",()=>A.A("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eBg","du5",()=>A.A("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eDI","dwn",()=>A.A("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eCU","dvA",()=>A.A("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eAD","dts",()=>A.A("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eCl","dv4",()=>A.A("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eDQ","dwv",()=>A.A("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eEb","dwQ",()=>A.A("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eCX","dvD",()=>A.A("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eBN","duz",()=>A.A("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eDL","dwq",()=>A.A("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eB0","dtQ",()=>A.A("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eBp","dud",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eBr","duf",()=>A.A("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eCt","dvc",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eDA","dwf",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eBR","duD",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eB3","dtT",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBv","duj",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eB4","dtU",()=>A.A("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eDz","dwe",()=>A.A("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eDp","dw4",()=>A.A("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eE7","dwM",()=>A.A("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eEa","dwP",()=>A.A("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eCv","dve",()=>A.A("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eCd","cVK",()=>A.A("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eDm","dw2",()=>A.A("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eE2","dwH",()=>A.A("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eDq","dw5",()=>A.A("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eAX","dtM",()=>A.A("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBH","duu",()=>A.A("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBP","duB",()=>A.A("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eD1","dvI",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eCS","dvy",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eBo","duc",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eDD","dwi",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eD7","dvO",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eD9","dvQ",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eB_","dtP",()=>A.A("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eBV","duH",()=>A.A("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eD_","dvG",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eDB","dwg",()=>A.A("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBO","duA",()=>A.A("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eB1","dtR",()=>A.A("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDw","dwb",()=>A.A("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eBT","duF",()=>A.A("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eD2","dvJ",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.l)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.e3l,D.ekI,D.edR,D.e5V,D.e1r,D.e3t,D.e8Q,D.epO,D.edN,D.egv,D.eqO,D.efO,D.ecP,D.e5x,D.eft,D.ecU,D.ea4,D.dWF,D.e4P,D.eha],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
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
w($,"eDM","dwr",()=>A.A("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eBD","duq",()=>A.A("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eBU","duG",()=>A.A("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eCY","dvE",()=>A.A("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eCK","dvr",()=>A.A("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eCL","dvs",()=>A.A("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eCH","dvo",()=>A.A("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eBZ","duK",()=>A.A("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eE9","dwO",()=>A.A("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eDV","dwA",()=>A.A("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eAU","dtJ",()=>A.A("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eCb","duX",()=>A.A("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eBt","duh",()=>A.A("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eE5","dwK",()=>A.A("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eCk","dv3",()=>A.A("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eAP","dtE",()=>A.A("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eAT","dtI",()=>A.A("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eCI","dvp",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eEJ","dxm",()=>A.A("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eGf","cVZ",()=>A.A("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eFj","dxU",()=>A.A("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eFA","cVU",()=>A.A("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eFq","cVT",()=>A.A("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eF2","cLM",()=>A.A("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eGl","dyN",()=>A.A("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eF_","dxC",()=>A.A("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eFE","dyc",()=>A.A("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eG4","dyA",()=>A.A("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eGn","dyP",()=>A.A("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eF9","cVS",()=>A.A("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eEA","dxe",()=>A.A("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eFQ","dym",()=>A.A("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eFg","dxR",()=>A.A("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eF0","dxD",()=>A.A("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eFr","dy0",()=>A.A("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eG2","dyy",()=>A.A("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eFl","dxW",()=>A.A("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eFG","cVV",()=>A.A("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eGg","dyJ",()=>A.A("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eEN","dxq",()=>A.A("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eFe","dxP",()=>A.A("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eFW","dys",()=>A.A("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eEY","dxA",()=>A.A("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eGq","dyS",()=>A.A("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eEL","dxo",()=>A.A("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eFt","dy2",()=>A.A("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eER","dxu",()=>A.A("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eGs","dyU",()=>A.A("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eF8","dxK",()=>A.A("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eEZ","dxB",()=>A.A("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eFn","dxY",()=>A.A("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eGw","dyY",()=>A.A("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eGv","dyX",()=>A.A("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eFy","dy7",()=>A.A("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eFf","dxQ",()=>A.A("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eFa","dxL",()=>A.A("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eGe","cVY",()=>A.A("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eFT","dyp",()=>A.A("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eFF","dyd",()=>A.A("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eFh","dxS",()=>A.A("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eG0","dyw",()=>A.A("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eF3","dxF",()=>A.A("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eGr","dyT",()=>A.A("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eFH","dye",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eEF","dxj",()=>A.A("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eFp","dy_",()=>A.A("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eF6","dxI",()=>A.A("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eEP","dxs",()=>A.A("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eFI","dyf",()=>A.A("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eEz","dxd",()=>A.A("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eGm","dyO",()=>A.A("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eFS","dyo",()=>A.A("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eFB","dy9",()=>A.A("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eFu","dy3",()=>A.A("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eG8","dyE",()=>A.A("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eGo","dyQ",()=>A.A("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eGc","cVX",()=>A.A("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eFx","dy6",()=>A.A("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eEM","dxp",()=>A.A("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eEO","dxr",()=>A.A("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eG1","dyx",()=>A.A("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eFO","dyk",()=>A.A("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eFN","dyj",()=>A.A("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eF7","dxJ",()=>A.A("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eG5","dyB",()=>B.c([A.A("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.A("\\d # (?:a|per) head\\W*$"),A.A("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.A("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.A("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.A("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.A("\\bfound .* in # my "),A.A("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.A("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.A("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.A("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.A("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.A("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.A("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bice # cream\\b|^\\W*paid # with \\d"),A.A("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\b(?:first|second|third) class # ticket\\b"),A.A("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.A("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.A("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.A("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.A("\\bless than # (?:usual|normal|before)\\W*$"),A.A("\\bblack # friday\\b"),A.A("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.A("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.A("^\\W*size \\d+ # [a-z]"),A.A("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.A("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.A("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.A("\\blast (?:night|week|weekend)'?s # [a-z]"),A.A("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.A("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.A("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.A("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.A("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.A("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bthe day after # tomorrow\\b"),A.A("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bnew category for # (?:it|that|this|them)\\W*$"),A.A("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.A("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.A("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.A("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.A("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.A("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.A("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.A("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.A("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.A("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.A("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.A("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.A("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.A("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.A("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.A("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.A("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.A("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.A("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.A("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.A("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.A("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.A("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.A("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.A("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.A("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.A("^\\W*half (?:of )?(?:the )?# "),A.A("\\bcategory for # (?:it|that)\\W*$"),A.A("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.A("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.A("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.A("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a4("G<d1>")))
w($,"eFM","dyi",()=>A.A("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eF5","dxH",()=>A.A("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eGb","dyH",()=>A.A("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eFd","dxO",()=>A.A("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eG6","dyC",()=>A.A("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eFz","dy8",()=>A.A("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eGp","dyR",()=>A.A("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eEX","dxz",()=>A.A("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eEK","dxn",()=>A.A("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eF4","dxG",()=>A.A("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eFJ","dyg",()=>A.A("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eGd","dyI",()=>A.A("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eFb","dxM",()=>A.A("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eFc","dxN",()=>A.A("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eEQ","dxt",()=>A.A("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eFi","dxT",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eFP","dyl",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eFD","dyb",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eFo","dxZ",()=>A.A("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eFm","dxX",()=>A.A("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eFs","dy1",()=>A.A("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eGi","dyL",()=>A.A("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eG7","dyD",()=>A.A("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eEE","dxi",()=>A.A("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eFZ","cVW",()=>A.A("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eG3","dyz",()=>A.A("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eEH","dxk",()=>A.A("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eFX","dyt",()=>A.A("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eEW","a1E",()=>B.b("\\d",!0,!1))
w($,"eGj","dyM",()=>A.A("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eES","dxv",()=>A.A("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eEG","cVR",()=>A.A("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eFw","dy5",()=>A.A("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eGk","cW_",()=>A.A("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eED","dxh",()=>A.A("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eGa","dyG",()=>A.A("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eG9","dyF",()=>A.A("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eEI","dxl",()=>A.A("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eFR","dyn",()=>A.A("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eFL","cLN",()=>A.A("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eEV","dxy",()=>A.A("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eFY","dyu",()=>A.A("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eEC","dxg",()=>A.A("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eEB","dxf",()=>A.A("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eG_","dyv",()=>A.A("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eGh","dyK",()=>A.A("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eFK","dyh",()=>A.A("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eFv","dy4",()=>A.A("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eF1","dxE",()=>A.A("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eGu","dyW",()=>A.A("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eGt","dyV",()=>A.A("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eET","dxw",()=>A.A("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eEU","dxx",()=>A.A("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eFV","dyr",()=>A.A("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eFk","dxV",()=>A.A("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eFC","dya",()=>A.A("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eFU","dyq",()=>A.A("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eH1","aw2",()=>A.A("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eHd","dzv",()=>A.A("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eH5","dzo",()=>A.A("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eH0","dzk",()=>A.A("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eH3","dzm",()=>A.A("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eH6","dzp",()=>A.A("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eH7","dzq",()=>A.A("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eHc","dzu",()=>A.A("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eHb","dzt",()=>A.A("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eH8","dzr",()=>A.A("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eH4","dzn",()=>A.A("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eHe","dzw",()=>A.A("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eH9","cW2",()=>A.A("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eHa","dzs",()=>A.A("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eH2","dzl",()=>A.A("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"ecr","pC",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"edp","cL2",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"edi","daE",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"ecP","dag",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"edq","daJ",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"edd","daz",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"ecE","da6",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"edh","daD",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"ecC","cTb",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"ed4","dat",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"ed8","daw",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"ecR","dai",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"ecM","dad",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"ecS","daj",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"ecz","da4",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"ecB","da5",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"ed3","das",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"ecH","da9",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"ecT","cTd",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"edg","daC",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"ed6","a1g",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"edk","daF",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"ed1","daq",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"eda","dax",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"ed7","dav",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"ecA","cTa",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"ecI","daa",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"ecF","da7",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"ecs","cKZ",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"edm","daH",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"ecp","d9Z",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"ecL","dac",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"edo","daI",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"ecO","daf",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"ecN","dae",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"edl","daG",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eco","cT8",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"ecZ","cL_",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"ecY","dao",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cL_().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"ecX","dan",()=>B.b($.cL_().a+"\\W*$",!1,!1))
w($,"ede","daA",()=>A.A("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"ecK","dab",()=>A.A("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"edj","cTg",()=>A.A("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ecU","dak",()=>A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"ect","da0",()=>A.A("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"ed9","cTe",()=>A.A("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"edn","cL1",()=>A.A("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"edf","daB",()=>A.A("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"edb","day",()=>A.A("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"ed2","dar",()=>A.A("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"ecG","da8",()=>A.A("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"ecq","da_",()=>A.A("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ecV","dal",()=>A.A("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ed0","dap",()=>A.A("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"ed_","cL0",()=>A.A("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"ecJ","cTc",()=>A.A("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"ecW","dam",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"ecu","da1",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"ed5","dau",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"ecx","cT9",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"ecw","da2",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"ecD","lt",()=>B.b("\\d",!0,!1))
w($,"ecv","avB",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"ecy","da3",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"ecQ","dah",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"edc","cTf",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eOA","a1I",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eJt","cLS",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"eR4","dI_",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"eWF","Er",()=>new A.ctG().$0())
w($,"eWC","dMM",()=>{var v=$.Er().gci()
return v.cv(v,0,new A.cty(),x.S)})
w($,"eWD","dMN",()=>{var v,u,t=B.D(B.a4("d1"),x.N)
for(v=D.dAH.gdn(),v=v.gH(v);v.k();){u=v.gu()
t.q(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"eWz","dMK",()=>H.cRE("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"eWA","iM",()=>H.cRE("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"eWB","dML",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received|receive|income|incoming|earnings|won|winnings|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"eWE","dMO",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"eWH","cXh",()=>{var v,u="kr",t=x.N
t=B.iY($.cWW(),t,t)
t.q(0,"us$","USD")
t.q(0,"bucks","dollar")
t.q(0,"us dollars","USD")
t.q(0,"francs","CHF")
t.q(0,"swiss francs","CHF")
t.q(0,"kroner",u)
t.q(0,"kronor",u)
t.q(0,"krona",u)
t.q(0,"krone",u)
t.q(0,"koruna","CZK")
t.q(0,"rupee","INR")
t.q(0,"rupees","INR")
t.q(0,"shekels","ILS")
t.q(0,"liras","TRY")
t.q(0,"quid","GBP")
t.q(0,"british pounds","GBP")
t.q(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.dn("USD",B.c(["american"],v),F.e8,C.bh))
t.C(0,E.dn("AUD",B.c(["australian","aussie"],v),F.e8,C.bh))
t.C(0,E.dn("CAD",B.c(["canadian"],v),F.e8,C.bh))
t.C(0,E.dn("HKD",B.c(["hong kong"],v),F.e8,C.bh))
t.C(0,E.dn("NZD",B.c(["new zealand","kiwi"],v),F.e8,C.bh))
t.C(0,E.dn("SGD",B.c(["singapore"],v),F.e8,C.bh))
t.C(0,E.dn("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bh))
t.C(0,E.dn("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bh))
t.C(0,E.dn("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bh))
t.C(0,E.dn("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bh))
t.C(0,E.dn("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bh))
t.C(0,E.dn("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bh))
t.C(0,E.dn("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bh))
t.C(0,E.dn("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bh))
t.C(0,E.dn("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bh))
t.C(0,E.dn("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bh))
t.C(0,E.dn("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bh))
t.C(0,E.dn("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bh))
t.C(0,E.dn("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bh))
t.C(0,E.dn("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bh))
t.C(0,E.dn("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bh))
t.C(0,E.dn("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bh))
t.C(0,E.dn("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bh))
t.C(0,E.dn("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bh))
t.C(0,E.dn("THB",B.c(["thai"],v),B.c(["baht"],v),C.bh))
t.C(0,E.dn("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bh))
t.C(0,E.dn("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bh))
t.q(0,"euro","EUR")
t.q(0,"euros","EUR")
t.q(0,"\u20ac","EUR")
return t})})()};
(a=>{a["7Zfk/CLHcq6+Xt0ZY3z8nIVPvKM="]=a.current})($__dart_deferred_initializers__);
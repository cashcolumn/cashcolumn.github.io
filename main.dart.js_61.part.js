((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
A4(d){var w,v,u,t=B.b("^\\d+",!0,!1,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.aq(s[0],null)
v=D.WY.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.WY.h(0,d)
else{w=t.b[0]
w.toString
u=B.aq(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rh(d,e,f){var w=B.aa(B.ah(d,e+1,0,0,0,0,0))
return B.ah(d,e,f>w?w:f,0,0,0,0)},
d1X(d,e){var w=B.ah(B.J(d),B.U(d),B.aa(d),0,0,0,0),v=A.rh(B.J(d),B.U(d),e)
return v.dD(w)?A.rh(B.J(d),B.U(d)+1,e):v},
ekC(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.ayk()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ah(B.aq(w,null),12,31,0,0,0,0)}v=D.h9.h(0,w[1])
v.toString
w=w[2]
u=B.aZ(w==null?"":w,null)
if(u==null)u=v<B.U(e)?B.J(e)+1:B.J(e)
return B.ah(u,v+1,0,0,0,0,0)},
a2x(d,e,f){var w,v,u,t,s=B.ah(B.J(e),B.U(e),B.aa(e),0,0,0,0)
A.eho(d,s)
w=new A.cCG(s)
v=new A.cD6()
d.bX(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1,!1),new A.cCH(v))
d.bX(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1,!1),new A.cCI(v))
d.bX(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1,!1),new A.cCJ(v))
d.bX(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1,!1),new A.cCU(v,w,s))
d.bX(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1,!1),new A.cCX(s,v))
d.bX(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1,!1),new A.cCY(v,w,s))
d.bX(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1,!1),new A.cCZ(v,s))
d.bX(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1,!1),new A.cD_(v))
d.bX(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1,!1),new A.cD0(v))
d.bX(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1,!1),new A.cD1(v))
d.bX(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1,!1),new A.cD2(v,s))
d.bX(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1,!1),new A.cCK(s,v))
d.bX(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1,!1),new A.cCL(v))
d.bX(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1,!1),new A.cCM(v))
if(!C.b.B(d.a,new A.cCN())){u=new A.cD5(d)
d.bX(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1,!1),new A.cCO(u,v,w,s))
d.bX(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.ayk()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1,!1),new A.cCP(s,w,u,v))}d.bX(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1,!1),new A.cCQ(v))
d.bX(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1,!1),new A.cCR(s,v))
u=new A.cD3(w,s,v)
t=$.ayk()
d.bX(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cCS(u))
d.bX(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cCT(u))
d.bX(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1,!1),new A.cCV(u))
d.bX(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1,!1),new A.cCW(s,v,w))},
eho(d,e){var w,v=new A.cxz(e),u=new A.cxJ(e),t=new A.cxP(e)
d.bX(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1,!1),new A.cvV())
w=new A.cxq(v,e)
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cvW(w))
d.bX(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cvX(w))
d.bX(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cw7(w))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1,!1),new A.cwi(w))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1),new A.cwt(w))
w=$.ayk()
d.bX(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1,!1),new A.cwE(v,t))
d.bX(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1,!1),new A.cwP(v,t))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1,!1),new A.cx_(v,u))
d.bX(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1,!1),new A.cxa(v,u))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.cxk(v,new A.cxI()))
D.dNL.aN(0,new A.cvY(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bX(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cvZ(e))
d.bX(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1,!1),new A.cw_())
v=new A.cxl()
d.bX(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cw0(e,v))
d.bX(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1,!1),new A.cw1(v))
d.bX(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1,!1),new A.cw2(e,v))},
cCG:function cCG(d){this.a=d},
cD6:function cD6(){},
cD7:function cD7(){},
cCH:function cCH(d){this.a=d},
cCI:function cCI(d){this.a=d},
cCJ:function cCJ(d){this.a=d},
cCU:function cCU(d,e,f){this.a=d
this.b=e
this.c=f},
cCX:function cCX(d,e){this.a=d
this.b=e},
cCY:function cCY(d,e,f){this.a=d
this.b=e
this.c=f},
cCZ:function cCZ(d,e){this.a=d
this.b=e},
cD_:function cD_(d){this.a=d},
cD0:function cD0(d){this.a=d},
cD1:function cD1(d){this.a=d},
cD2:function cD2(d,e){this.a=d
this.b=e},
cCK:function cCK(d,e){this.a=d
this.b=e},
cCL:function cCL(d){this.a=d},
cCM:function cCM(d){this.a=d},
cCN:function cCN(){},
cD5:function cD5(d){this.a=d},
cCO:function cCO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCP:function cCP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cCQ:function cCQ(d){this.a=d},
cCR:function cCR(d,e){this.a=d
this.b=e},
cD3:function cD3(d,e,f){this.a=d
this.b=e
this.c=f},
cD4:function cD4(d){this.a=d},
cCS:function cCS(d){this.a=d},
cCT:function cCT(d){this.a=d},
cCV:function cCV(d){this.a=d},
cCW:function cCW(d,e,f){this.a=d
this.b=e
this.c=f},
cxz:function cxz(d){this.a=d},
cxE:function cxE(){},
cxJ:function cxJ(d){this.a=d},
cxP:function cxP(d){this.a=d},
cvV:function cvV(){},
cvI:function cvI(){},
cxq:function cxq(d,e){this.a=d
this.b=e},
cvW:function cvW(d){this.a=d},
cvX:function cvX(d){this.a=d},
cw7:function cw7(d){this.a=d},
cwi:function cwi(d){this.a=d},
cwt:function cwt(d){this.a=d},
cwE:function cwE(d,e){this.a=d
this.b=e},
cwP:function cwP(d,e){this.a=d
this.b=e},
cx_:function cx_(d,e){this.a=d
this.b=e},
cxa:function cxa(d,e){this.a=d
this.b=e},
cxI:function cxI(){},
cxk:function cxk(d,e){this.a=d
this.b=e},
cvY:function cvY(d,e,f){this.a=d
this.b=e
this.c=f},
cvH:function cvH(d,e){this.a=d
this.b=e},
cvZ:function cvZ(d){this.a=d},
cw_:function cw_(){},
cvG:function cvG(){},
cxl:function cxl(){},
cw0:function cw0(d,e){this.a=d
this.b=e},
cw1:function cw1(d){this.a=d},
cw2:function cw2(d,e){this.a=d
this.b=e},
dhf(d){return new B.ir(A.ef9(d),x.D)},
ef9(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dhf(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bH(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.P(w,0,w.length-2),1
case 5:case 4:v=C.c.bH(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.P(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bH(w,"s")&&!C.c.bH(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.P(w,0,s-1),1
case 12:v=C.c.bH(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.P(w,0,s-2),1
case 15:case 14:v=C.c.bH(w,"ies")?16:17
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
M8(d){var w,v,u
for(w=new B.ms(A.dhf(d).a());w.k();){v=w.b
u=$.Fj().h(0,v)
if(u!=null)return u}return null},
df(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.d([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.al){++w
continue}u=Math.min($.dZQ(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.b3(a0,w,w+u)
if(C.b.B(m,new A.cD9()))break A
l=B.A(m).i("ar<1,j>")
k=new B.ar(m,new A.cDa(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a1))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.b.gE(m)
i=i.a===D.al&&$.j4().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.Fj().h(0,"birthday card")
i.toString
n=new A.qe(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.Fj().h(0,"superdrug")
i.toString
n=new A.qe(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.M8(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.M8(k)
if(f==null)break A
e=new B.ar(m,new A.cDb(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1,!1)
n=new A.qe(w,u,k,B.fZ(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.egt(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
egt(d,e){var w,v
if(d.a===D.al&&$.j4().j(0,d.c))return null
w=d.c
v=$.egB.cK(w,new A.cqN(w))
return v==null?null:new A.qe(e,1,w,d.b,v)},
dhX(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dhX(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a8(d,v)===C.c.a8(e,v):C.c.a8(d,v)===C.c.a8(e,w)},
nt(d,e,f){return new A.E9(d,B.b("^(?:"+e+")$",!0,!1,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1,!1))},
cY3(d){var w=B.C(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
return C.c.U(B.C(w,v," "))},
e2U(d){var w=d.length
return w>3&&C.c.bH(d,"s")&&!C.c.bH(d,"ss")?C.c.P(d,0,w-1):d},
xJ(d){var w=C.c.c_(A.cY3(d),B.b("\\s+",!0,!1,!1))
return new B.ar(w,A.djg(),B.A(w).i("ar<1,j>")).aa(0," ")},
Gw(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.A(d).i("o<1>")
v=w.i("v.E")
u=B.x(new B.o(d,new A.aHn(),w),v)
t=B.x(new B.o(d,new A.aHo(),w),v)
w=new A.aHq()
v=new A.aHr()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.d9L(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eR1.j(0,C.b.gE(w))||D.eQ8.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d9L(u)
if(v.$1(r))v=C.b.B(u,w)||C.b.B(e,new A.aHp())
else v=!1
if(v){w=B.a3(new B.o(u,w,B.A(u).i("o<1>")))
return w==null?r:w}return r},
d9L(d){var w=B.A(d).i("o<1>"),v=new B.o(d,new A.aHh(),w)
if(!v.ga3(0))return v.gE(0)
w=B.a3(new B.o(d,new A.aHi(),w))
return w==null?C.b.gE(d):w},
qe:function qe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cD9:function cD9(){},
cDa:function cDa(){},
cDb:function cDb(){},
cqN:function cqN(d){this.a=d},
E9:function E9(d,e,f){this.a=d
this.b=e
this.c=f},
aHf:function aHf(d){this.a=d
this.b=$},
aHg:function aHg(){},
aHs:function aHs(d){this.a=d},
aHt:function aHt(d){this.a=d},
aHu:function aHu(d){this.a=d},
aHj:function aHj(d,e){this.a=d
this.b=e},
aHk:function aHk(d){this.a=d},
aHl:function aHl(d){this.a=d},
aHm:function aHm(d){this.a=d},
aHn:function aHn(){},
aHo:function aHo(){},
aHq:function aHq(){},
aHr:function aHr(){},
aHp:function aHp(){},
aHh:function aHh(){},
aHi:function aHi(){},
ehX(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.aq(p,null)
p=d.h(0,3)
p.toString
v=B.aq(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.dje&&v<=12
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
return"on "+C.cg[s-1]+" "+r+p+q},
djf(d){var w,v,u,t=null,s=B.ap(B.ap(d,$.dWy(),A.ekD(),t),$.dYc(),new A.cDd(),t),r=$.dNC(),q=B.ap(B.ap(B.ap(B.C(s,r,"a hundred"),$.dQC(),new A.cDe(),t),$.dTc(),new A.cDf(),t),$.dTI(),new A.cDg(),t)
for(s=$.dMQ(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.C(q,v.a,v.b)}for(s=$.dV5(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ap(q,u.a,new A.cDh(v),t)}return q},
cDd:function cDd(){},
cDe:function cDe(){},
cDf:function cDf(){},
cDg:function cDg(){},
cDh:function cDh(d){this.a=d},
cY4(d){var w=J.MI(d)
C.b.cf(w,new A.aHw())
return new B.ar(w,B.awV(),B.A(w).i("ar<1,j>")).aa(0,"|")},
xK(d){return B.b(d,!1,!1,!1)},
cY5(d){var w=B.b("\\s+",!0,!1,!1),v=B.C(d.toLowerCase(),w," ")
w=D.zl.h(0,v)
return w==null?$.axE().h(0,v):w},
d9O(d){var w,v,u
if(d==null)return null
w=C.c.c_(d.toLowerCase(),B.b("[\\s-]",!0,!1,!1))
v=D.qi.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qi.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d9M(d){var w=B.dn(C.c.F(B.C(d,",","")," ","."))
return C.h.a4((w==null?0:w)*100)},
e2W(d){var w,v,u,t=$.dlW().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.F7(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cY5(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1,!1)
w=w[1]
w.toString
return new B.Za(u.b.test(w),v)},
d9N(d,e){var w=C.e.S(d,100)===0&&!E.d1Q(E.x2(e).a)?0:2
return C.h.ar(d/100,w)+" dollars"},
e2X(d){var w,v,u,t=null,s={},r=B.d([],x.f),q=B.ap(d,$.dm1(),new A.aHD(),t)
s.a=q
q=B.ap(q,$.dlX(),new A.aHE(),t)
s.a=q
w=new A.aHK(r)
q=B.ap(B.ap(q,$.d3f(),new A.aHF(w),t),$.dlV(),new A.aHG(w),t)
s.a=q
q=B.ap(q,$.d3g(),new A.aHH(s,r),t)
s.a=q
q=B.ap(q,$.dlY(),new A.aHI(r),t)
s.a=q
v=$.dlZ().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.F7(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cY5(u)
u.toString
r.push(new B.c(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aO(r,new A.aHJ()))return t
return new A.aHv(s.a,r)},
e2V(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bj(w,0,v),t=J.a0(u.a),u=u.b,s=new B.bP(t,u);s.k();){r=s.c
r=r>=0?new B.c(u+r,t.gu()):B.a5(B.aW())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.d([],x.m)
for(v=B.bj(d,0,v),t=J.a0(v.a),v=v.b,s=new B.bP(t,v),r=J.ak(w);s.k();){n=s.c
n=n>=0?new B.c(v+n,t.gu()):B.a5(B.aW())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.c(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bM(e.b,new A.aHy())
m=B.x(w,w.$ti.i("v.E"))
if(C.b.cd(m,0,new A.aHz(),x.S)===C.b.gX(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.b.gX(u).a},
aHv:function aHv(d,e){this.a=d
this.b=e},
aHw:function aHw(){},
aHD:function aHD(){},
aHE:function aHE(){},
aHK:function aHK(d){this.a=d},
aHF:function aHF(d){this.a=d},
aHG:function aHG(d){this.a=d},
aHH:function aHH(d,e){this.a=d
this.b=e},
aHI:function aHI(d){this.a=d},
aHJ:function aHJ(){},
aHA:function aHA(d){this.a=d},
aHB:function aHB(d){this.a=d},
aHC:function aHC(){},
aHx:function aHx(d){this.a=d},
aHy:function aHy(){},
aHz:function aHz(){},
zR(d,e,f,g){return new A.ark(d,e,f,g,B.d([],x.R),B.H(x.a))},
zS(d){return B.b(d,!1,!1,!1)},
ebQ(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a1||u===D.bX||v.c==="and")return!1
if(u===D.al){v=$.j4().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d0n(d){return C.c.U(new B.ar(B.d(d.b.split(" "),x.s),new A.c6o(),x.C).aa(0," "))},
LT(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j4().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
eat(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bX(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1,!1),new A.bIr())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1,!1).q(c5.gc3())
if(w!=null){v=B.aC(J.bM(c4.b,new A.bIs(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bM(u,new A.bIt())
s=B.x(t,t.$ti.i("v.E"))
if(s.length===0)return!1
A.eav(c4,c5,s)
t=c5.gc3()
r=B.b(" [.,](?= |$)",!0,!1,!1)
q=C.c.U(C.c.F(B.C(t,r,""),$.d5M(),""))
t=c5.a
r=B.A(t).i("o<1>")
p=B.x(new B.o(t,new A.bIE(),r),r.i("v.E"))
t=B.A(s).i("o<1>")
o=B.aC(new B.o(s,new A.bIM(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zx(c4,u,r,"!!",!1)
m=new A.bIU(n)
l=new A.bIT(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.al){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.d([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.al)r.push(g)}f=c4.a.pl(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.df(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.d(u.slice(0),B.A(u))
e.pop()
C.b.cL(e,new A.bIN())
c4.a8X(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1,!1)
r=r.b.test(q)}if(r){d=c4.ff(p[p.length-2],n.mq(o))
a0=c4.ff(C.b.gG(p),n.mq(o))
if(d+a0===Math.abs(o.a)){v=o.aW()
v.db=null
v.bt(a0)
c4.f.push(v)
return l.$2(B.d([o],x.R),new A.bIO(d))}}if(A.eas(c4,c5.gc3(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.eau(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gX(p)
a2=new A.bIV(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bIP(a2))
t=B.b("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.b("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)u=a4<=a5||a4>a5*1.35
else u=!1
if(u)return a3&&a4>a5
return l.$2(B.d([o],x.R),new A.bIQ(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1,!1)
if(t.b.test(q)){a4=c4.ff(a1,D.cn)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bIR(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.ff(a1,D.cn)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bIS(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kX(c5.a,new A.bIu())
a7=n.Zu("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.d([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a8(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.ff(a1,D.cn)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bIv(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1,!1)
if(t.b.test(q)){a4=c4.ff(a1,D.cn)
return l.$2(B.d([o],x.R),new A.bIw(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bIx(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bIy(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1,!1)
if(t.b.test(q)&&c4.ff(a1,D.cn)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bIz(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.aq(u,c3)
u=B.b("minus|less",!0,!1,!1)
u=u.b.test(q)
return l.$2(B.d([o],x.R),new A.bIA(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.aq(t,c3)
u=m.$1(C.c.P(q,0,u.index))
return l.$2(B.d([u==null?o:u],x.R),new A.bIB(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.aq(u,c3)
return l.$2(B.d([o],x.R),new A.bIC(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.d([v==null?o:v],x.R),new A.bID(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bIF(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bIW().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.ff(a1,D.cn)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.d([v],x.R),new A.bIG(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1,!1)
r=n.rU(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.LT(t)
r=B.d([a1,D.anv,D.ans],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.al){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zx(c4,u,r,"",!1).Zu(new A.qc(r).gc3(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1,!1)
b7=r.b.test(q)
if(b7){v=B.aC(new B.o(s,new A.bIH(c4,p,n),t))
if(v!=null)return l.$2(B.d([v],x.R),new A.bII(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aC(new B.o(s,new A.bIJ(p),t))
if(v!=null)return l.$2(B.d([v],x.R),new A.bIK(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.b.bs(c5.a,a1)
t=new A.qc(C.b.b3(c5.a,b9,c0)).gc3()
j=B.b("(?:^| )[.,](?= |$)",!0,!1,!1)
t=B.C(t,j,"")
j=$.d5M()
c1=C.c.U(B.fZ(t,j,"",0))
c2=new A.zx(c4,u,c5.a,"!!",!1).rU(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.m(0,C.b.gX(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b9<1>")
u=B.x(new B.b9(b8,u),u.i("v.E"))
return l.$2(u,new A.bIL(c4,b8,n))}return!1},
eav(d,e,f){var w,v,u,t,s,r,q,p=new A.bJn(f)
e.bX(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1,!1),new A.bJf(d,p))
e.bX(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1,!1),new A.bJg(d,p))
w=B.A(f).i("o<1>")
v=B.x(new B.o(f,new A.bJh(),w),w.i("v.E"))
w=!1
if(v.length===1)if(C.b.gX(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1,!1)
u=e.gc3()
w=w.b.test(u)}if(w){t=C.b.du(e.a,new A.bJi())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a1)++t
w=B.d([D.anu],x.U)
C.b.C(w,C.b.dF(e.a,t))
w.push(D.FX)
for(u=C.b.gX(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oZ(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bX(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1,!1),new A.bJj(f))
e.bX(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1,!1),new A.bJk())
e.bX(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1,!1),new A.bJl(f))
e.bX(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1,!1),new A.bJm())},
eas(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bIq(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.d([a9],x.R),new A.bI9())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bIa())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bIb())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1,!1)
t=B.b("!+",!0,!1,!1)
r=a4.q(B.C(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.d([p,o],x.R),new A.bIi(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1,!1)
if(a4.b.test(a7)){for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1,!1)
if(!a4.b.test(a7))return!1
v=B.aC(J.bM(a5.b,new A.bIj(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bIk(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gX(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bIl(a5,n,b0))}a4=$.dFw()
if(a4.b.test(a7)&&a5.ff(n,D.cn)<Math.abs(a9.a))return!0
a4=J.bM(a5.b,new A.bIm())
l=B.x(a4,a4.$ti.i("v.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1,!1)
a4=a4.b.test(a7)&&C.b.cd(l,0,new A.bIn(),x.S)===a5.ff(n,D.cn)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1,!1)
if(a4.b.test(a7)&&a5.ff(n,b0.mq(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.ff(n,b0.mq(a9))
if(k<Math.abs(a9.a))return b1.$2(B.d([a9],x.R),new A.bIo(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.d([a9],x.R),new A.bIp(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1,!1)
i=a4.b.test(a7)
if(w||i){k=a5.ff(n,D.cn)
if(i&&C.b.B(l,new A.bIc(k)))return!1
return b1.$2(l,new A.bId(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.d([a9],x.R),new A.bIe(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.d([v],x.R),new A.bIf(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.ff(n,b0.mq(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.d([v],x.R),new A.bIg(k,f))}k=a5.ff(n,D.cn)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.d([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a3(new B.i6(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.d([v],x.R),new A.bIh(a7,k,e))},
eau(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gja()
u=a0.b[1]
u.toString
w=v.nz(u)}if(w!=null)return a7.$2(new B.o(a4,new A.bIX(),B.A(a4).i("o<1>")),new A.bIY(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1,!1).q(a2)!=null){t=C.b.hV(a3.a,new A.bIZ())
v=B.d([],x.U)
for(u=a3.a,u=B.bd(u,t+1,null,B.A(u).c),s=u.$ti,u=new B.b0(u,u.gt(0),s.i("b0<aM.E>")),s=s.i("aM.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.al)v.push(r)}q=a1.a.pl(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aW()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fB(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1,!1)
if(v.b.test(a2)){v=a6.rU(a2)
o=v==null?null:B.aC(v.a)
v=B.x(a3.a,x.F)
n=new A.qc(v)
v=a1.d
A.a2x(n,v,!1)
u=n.a
m=B.a3(new B.o(u,new A.bJ2(),B.A(u).i("o<1>")))
if(o!=null&&m!=null){u=o.aW()
u.db=null
u.oV(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.d([a5],x.R),new A.bJ3())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1,!1)
v=v.b.test(a2)?new B.o(a4,new A.bJ4(),B.A(a4).i("o<1>")):B.d([a5],x.R)
return a7.$2(v,new A.bJ5())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rU(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bJ6())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rU(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bJ7())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.d([C.b.gG(a4)],x.R),new A.bJ8(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1,!1).q(a2)
if(g!=null&&C.b.aO(a4,new A.bJ9())){f=C.b.cd(a4,0,new A.bJ_(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bJ0(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.d([e,d],x.R),new A.bJ1(e,Math.abs(u),Math.abs(v)))}return!1},
eaw(d,e){var w,v,u=new A.bJF(),t=new A.bJG(d,e)
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bJt())
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bJu())
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1,!1),new A.bJv(u,t))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1,!1),new A.bJx(t,u))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1,!1),new A.bJy(t,d,u))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1,!1),new A.bJz(u,t))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1,!1),new A.bJA(u,d))
e.bX(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1,!1),new A.bJB(u,t))
w=e.a
if(new B.o(w,new A.bJC(),B.A(w).i("o<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1,!1)
v=e.gc3()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bX(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1,!1),new A.bJD(w))
w=w.a
if(w!=null){e.bX(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1,!1),new A.bJE(t,d,w,u))
e.bX(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1,!1),new A.bJw())}}},
e35(d,e){var w=x.N,v=x.v
return new A.GC(d,e,B.D(w,x.B),B.d([],x.s),C.j,B.D(w,v),B.D(w,v))},
lk(d){return d.length===0?d:d[0].toUpperCase()+C.c.a8(d,1)},
e37(d){var w,v,u,t,s,r=A.cY(d)
A.a2x(r,new B.a_(Date.now(),0,!1),!1)
w=A.Gw(A.df(r.a),r.a)
if(w!=null)return B.d([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1,!1),"")],x.s)
v=B.d([],x.s)
for(u=A.v1(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bd(v,0,B.d3(3,"count",x.S),x.N).dE(0)},
e38(d){var w=A.cY(d).a,v=A.Gw(A.df(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.Au().h(0,u).a},
cY8(d,e){if(e!=null&&A.xJ(e.b)===A.xJ(d.c))return""
return A.lk(B.C(d.d,"_"," "))},
v1(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.al){t=u.c
s=$.j4().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e36(d){var w=B.A(d).i("o<1>")
w=B.J2(new B.o(d,new A.aIj(),w),3,w.i("v.E"))
w=B.io(w,new A.aIk(),B.G(w).i("v.E"),x.N).aa(0," ")
return A.lk(B.C(w,"_"," "))},
ark:function ark(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c7G:function c7G(d){this.a=d},
c7E:function c7E(d){this.a=d},
c7F:function c7F(){},
c7H:function c7H(){},
c7A:function c7A(d){this.a=d},
c7B:function c7B(){},
c7z:function c7z(d,e){this.a=d
this.b=e},
c7x:function c7x(){},
c7C:function c7C(){},
c7D:function c7D(d){this.a=d},
c7y:function c7y(d){this.a=d},
c8s:function c8s(d){this.a=d},
c8t:function c8t(){},
c8h:function c8h(d){this.a=d},
c8i:function c8i(){},
c8m:function c8m(){},
c8o:function c8o(){},
c8p:function c8p(){},
c6m:function c6m(){},
c6n:function c6n(){},
c8v:function c8v(){},
c8w:function c8w(){},
c8x:function c8x(){},
c8y:function c8y(){},
c8z:function c8z(d){this.a=d},
c5d:function c5d(){},
c5e:function c5e(){},
c6w:function c6w(){},
c6x:function c6x(){},
c6u:function c6u(){},
c6y:function c6y(){},
c6A:function c6A(d){this.a=d},
c6B:function c6B(){},
c6C:function c6C(){},
c6D:function c6D(d){this.a=d},
c6p:function c6p(){},
c6q:function c6q(){},
c6r:function c6r(){},
c6s:function c6s(){},
c6t:function c6t(){},
c73:function c73(d,e,f){this.a=d
this.b=e
this.c=f},
c71:function c71(d){this.a=d},
c7s:function c7s(d){this.a=d},
c7q:function c7q(){},
c7r:function c7r(){},
c7t:function c7t(){},
c7u:function c7u(d){this.a=d},
c7p:function c7p(){},
c7v:function c7v(){},
c7w:function c7w(){},
c6P:function c6P(){},
c6Q:function c6Q(){},
c6I:function c6I(){},
c6J:function c6J(){},
c6R:function c6R(){},
c6Y:function c6Y(){},
c7_:function c7_(){},
c6L:function c6L(){},
c6N:function c6N(d,e,f){this.a=d
this.b=e
this.c=f},
c6O:function c6O(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c6S:function c6S(d){this.a=d},
c6T:function c6T(){},
c6U:function c6U(){},
c6e:function c6e(){},
c6f:function c6f(){},
c6d:function c6d(){},
c6g:function c6g(){},
c6c:function c6c(){},
c6h:function c6h(){},
c6b:function c6b(){},
c5v:function c5v(d){this.a=d},
c5w:function c5w(){},
c5x:function c5x(d){this.a=d},
c5I:function c5I(){},
c5J:function c5J(){},
c5K:function c5K(){},
c5L:function c5L(){},
c5N:function c5N(d){this.a=d},
c5u:function c5u(){},
c5M:function c5M(){},
c5O:function c5O(){},
c7e:function c7e(){},
c7f:function c7f(){},
c7g:function c7g(){},
c7h:function c7h(){},
c5h:function c5h(d){this.a=d},
c5i:function c5i(){},
c5j:function c5j(){},
c5l:function c5l(){},
c5m:function c5m(d){this.a=d},
c6o:function c6o(){},
c7U:function c7U(){},
c7V:function c7V(){},
c7W:function c7W(){},
c7J:function c7J(d){this.a=d},
c7K:function c7K(d){this.a=d},
c7L:function c7L(){},
c7S:function c7S(){},
c7T:function c7T(){},
c7M:function c7M(){},
c7N:function c7N(){},
c7O:function c7O(){},
c7P:function c7P(){},
c7Q:function c7Q(){},
c7R:function c7R(){},
c7I:function c7I(d){this.a=d},
c5t:function c5t(d){this.a=d},
c5X:function c5X(){},
c5Y:function c5Y(){},
c5Z:function c5Z(){},
c63:function c63(){},
c64:function c64(){},
c65:function c65(){},
c66:function c66(d){this.a=d},
c67:function c67(){},
c8_:function c8_(){},
c80:function c80(){},
c7c:function c7c(){},
c8c:function c8c(d){this.a=d},
c8d:function c8d(d,e,f){this.a=d
this.b=e
this.c=f},
c8f:function c8f(d){this.a=d},
c81:function c81(){},
c82:function c82(d){this.a=d},
c83:function c83(d){this.a=d},
c84:function c84(d){this.a=d},
c85:function c85(d){this.a=d},
kB:function kB(d,e){this.a=d
this.b=e},
zx:function zx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bG9:function bG9(){},
bFx:function bFx(){},
bFy:function bFy(d){this.a=d},
bFz:function bFz(){},
bFA:function bFA(){},
bFB:function bFB(d){this.a=d},
bFC:function bFC(){},
bFO:function bFO(){},
bFP:function bFP(){},
bFQ:function bFQ(){},
bG0:function bG0(){},
bG1:function bG1(){},
bG2:function bG2(){},
bG3:function bG3(){},
bG4:function bG4(d){this.a=d},
bG5:function bG5(d){this.a=d},
bG6:function bG6(d){this.a=d},
bG7:function bG7(){},
bFR:function bFR(){},
bFw:function bFw(){},
bFa:function bFa(){},
bFb:function bFb(){},
bFc:function bFc(){},
bFm:function bFm(){},
bFn:function bFn(){},
bFo:function bFo(){},
bFp:function bFp(){},
bFq:function bFq(){},
bFr:function bFr(){},
bFs:function bFs(){},
bFK:function bFK(){},
bFL:function bFL(){},
bIr:function bIr(){},
bIs:function bIs(d){this.a=d},
bIt:function bIt(){},
bIE:function bIE(){},
bIM:function bIM(){},
bIU:function bIU(d){this.a=d},
bIW:function bIW(){},
bIT:function bIT(d,e){this.a=d
this.b=e},
bIN:function bIN(){},
bIO:function bIO(d){this.a=d},
bIV:function bIV(d,e,f){this.a=d
this.b=e
this.c=f},
bIP:function bIP(d){this.a=d},
bIQ:function bIQ(d,e,f){this.a=d
this.b=e
this.c=f},
bIR:function bIR(d){this.a=d},
bIS:function bIS(d){this.a=d},
bIu:function bIu(){},
bIv:function bIv(d){this.a=d},
bIw:function bIw(d){this.a=d},
bIx:function bIx(d){this.a=d},
bIy:function bIy(d){this.a=d},
bIz:function bIz(d,e){this.a=d
this.b=e},
bIA:function bIA(d,e,f){this.a=d
this.b=e
this.c=f},
bIB:function bIB(d){this.a=d},
bIC:function bIC(d){this.a=d},
bID:function bID(d){this.a=d},
bIF:function bIF(d){this.a=d},
bIG:function bIG(d){this.a=d},
bIH:function bIH(d,e,f){this.a=d
this.b=e
this.c=f},
bII:function bII(d,e,f){this.a=d
this.b=e
this.c=f},
bIJ:function bIJ(d){this.a=d},
bIK:function bIK(d){this.a=d},
bIL:function bIL(d,e,f){this.a=d
this.b=e
this.c=f},
bJn:function bJn(d){this.a=d},
bJf:function bJf(d,e){this.a=d
this.b=e},
bJd:function bJd(){},
bJe:function bJe(d,e){this.a=d
this.b=e},
bJg:function bJg(d,e){this.a=d
this.b=e},
bJc:function bJc(d){this.a=d},
bJh:function bJh(){},
bJi:function bJi(){},
bJj:function bJj(d){this.a=d},
bJk:function bJk(){},
bJl:function bJl(d){this.a=d},
bJb:function bJb(d){this.a=d},
bJm:function bJm(){},
bJa:function bJa(){},
bIq:function bIq(d){this.a=d},
bI9:function bI9(){},
bIa:function bIa(){},
bIb:function bIb(){},
bIi:function bIi(d,e,f){this.a=d
this.b=e
this.c=f},
bIj:function bIj(d,e,f){this.a=d
this.b=e
this.c=f},
bIk:function bIk(d,e,f){this.a=d
this.b=e
this.c=f},
bIl:function bIl(d,e,f){this.a=d
this.b=e
this.c=f},
bIm:function bIm(){},
bIn:function bIn(){},
bIo:function bIo(d){this.a=d},
bIp:function bIp(d){this.a=d},
bIc:function bIc(d){this.a=d},
bId:function bId(d,e){this.a=d
this.b=e},
bIe:function bIe(d){this.a=d},
bIf:function bIf(d){this.a=d},
bIg:function bIg(d,e){this.a=d
this.b=e},
bIh:function bIh(d,e,f){this.a=d
this.b=e
this.c=f},
bIX:function bIX(){},
bIY:function bIY(d){this.a=d},
bIZ:function bIZ(){},
bJ2:function bJ2(){},
bJ3:function bJ3(){},
bJ4:function bJ4(){},
bJ5:function bJ5(){},
bJ6:function bJ6(){},
bJ7:function bJ7(){},
bJ8:function bJ8(d){this.a=d},
bJ9:function bJ9(){},
bJ_:function bJ_(){},
bJ0:function bJ0(d,e,f){this.a=d
this.b=e
this.c=f},
bJ1:function bJ1(d,e,f){this.a=d
this.b=e
this.c=f},
bJF:function bJF(){},
bJG:function bJG(d,e){this.a=d
this.b=e},
bJH:function bJH(){},
bJt:function bJt(){},
bJu:function bJu(){},
bJv:function bJv(d,e){this.a=d
this.b=e},
bJx:function bJx(d,e){this.a=d
this.b=e},
bJy:function bJy(d,e,f){this.a=d
this.b=e
this.c=f},
bJs:function bJs(){},
bJz:function bJz(d,e){this.a=d
this.b=e},
bJr:function bJr(){},
bJA:function bJA(d,e){this.a=d
this.b=e},
bJq:function bJq(){},
bJB:function bJB(d,e){this.a=d
this.b=e},
bJp:function bJp(){},
bJC:function bJC(){},
bJD:function bJD(d){this.a=d},
bJo:function bJo(){},
bJE:function bJE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJw:function bJw(){},
GC:function GC(d,e,f,g,h,i,j){var _=this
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
aIu:function aIu(){},
aIv:function aIv(){},
aIB:function aIB(){},
aIo:function aIo(d){this.a=d},
aIp:function aIp(d,e){this.a=d
this.b=e},
aIm:function aIm(d){this.a=d},
aIl:function aIl(d){this.a=d},
aIn:function aIn(){},
aIw:function aIw(){},
aIx:function aIx(){},
aIq:function aIq(){},
aIC:function aIC(){},
aID:function aID(){},
aIz:function aIz(d){this.a=d},
aIA:function aIA(d,e){this.a=d
this.b=e},
aIy:function aIy(){},
aIr:function aIr(){},
aIs:function aIs(){},
aIt:function aIt(d){this.a=d},
aIj:function aIj(){},
aIk:function aIk(){},
bV_(d,e){var w,v,u=A.df(A.cY(d).a),t=A.df(A.cY(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.C(0,u[v].e.a)
if(!C.b.B(t,new A.bV0(s)))s=s.j(0,"home")&&C.b.B(t,new A.bV1())
else s=!0
return s},
eaY(d){var w=B.b("\\d",!1,!1,!1)
return w.b.test(d)&&C.b.B(A.df(A.cY(d).a),new A.bUX())},
df6(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
eb_(d,e){var w,v,u,t=B.C(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d5V()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dFN()
if(w.b.test(t))return e!=null
w=$.d5U()
if(w.b.test(t)){w=$.ay8()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d08(t)
u=A.df6(e)
w=!1
if(v!=null)if(A.df(A.cY(v).a).length!==0)w=u==null||u.length===0||!A.bV_(u,v)
return w},
eaZ(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d5V()
if(u.b.test(w))return A.eaY(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1,!1)
u=A.df(A.cY(B.C(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
df7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.C(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dFK().q(g).b[0]
v=w.length
if(v!==0){u=A.df7(C.c.a8(g,v))
return u==null?h:w+u}t=$.d09
if(t==="")t=h
v=!1
if($.df8){s=$.ay7()
if(s.b.test(g)){v=$.ay8()
v=!v.b.test(g)}}if(v){r=$.dFJ().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1,!1)
if(!v.b.test(g))return h
v=$.dFS()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dFR(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dFO()
if(B.es(p,n,0))break
p=B.Am(p,q.a,new A.bVR(s),0)}if(p!==g){v=B.b("\\s+",!1,!1,!1)
return C.c.U(B.C(p,v," "))}v=$.dFI()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dFM().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bx(q)
s=s[3]
s.toString
s=q>A.bx(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bx(s)
q=v[3]
q.toString
q=A.bx(q)
return B.e(v[1])+C.h.ar(s-q,2)}for(s=$.dFQ(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.ay8()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.c_(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aO(l,new A.bVS())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1,!1)
s=l[k]
if(v.b.test(s)&&A.anT(l[k])==null&&A.anT(l[k-1])!=null)l[k]="returned "+l[k]}v=B.d([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.anT(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bV_(l[s],l[k])}else s=!1
if(s)return h}v=B.d([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.anT(j)
v.push(q==null?j:q)}return C.b.aa(v,", ")===C.b.aa(l,", ")?h:C.b.aa(v,", ")}i=A.anT(p)
if(i!=null&&v&&A.bV_(t,i))return h
return i},
anT(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.ay8(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1,!1)
h=B.C(d,h," ")
if(i.b.test(h))return j
i=$.d5U()
w=i.b.test(d)
i=$.dFT()
v=i.b.test(d)
i=$.dFE()
u=i.b.test(d)
i=!w
if(i)h=!(v&&u)
else h=!1
if(h)return j
h=!1
if(i){t=B.b("\\b(?:fee|bill|payment due|charged)\\b",!1,!1,!1)
if(t.b.test(d)){h=B.b("\\bback\\b|refund|reimburs",!1,!1,!1)
h=!h.b.test(d)}}if(h)return j
h=!1
if(i){i=B.b("\\bgot \\D?\\d",!1,!1,!1)
if(i.b.test(d)){i=B.b("\\bback\\b|refund|reimburs|return",!1,!1,!1)
i=!i.b.test(d)}else i=h}else i=h
if(i)return j
i=B.b("\\breturns? (?:shipping|postage|label|fee|ticket|flight|trip|train|bus|journey|fare|ferry)\\b|\\bway back\\b",!1,!1,!1)
if(i.b.test(d)){i=B.b("\\d.*\\d",!1,!1,!1)
i=!i.b.test(d)}else i=!1
if(i)return j
d=C.c.A(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1,!1),""),$.dFG(),new A.bUY())
i=new A.bUZ()
s=$.dFP().q(d)
h=!1
if(s!=null){t=$.ay7()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.aq(t,j))/100
o=C.c.dg(d,h.index,q.gbm()," ")}else{n=$.dFL().q(d)
h=!1
if(n!=null){h=$.ay7()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.dg(d,h.index,q.gbm()," "+B.e(h[2])+" ")}else{h=$.cWt().b5(0,d)
l=B.x(h,B.G(h).i("v.E"))
if(l.length!==1)return j
q=C.b.gX(l)
h=q.b
t=h.index
if(A.df(A.cY(C.c.P(d,0,t)).a).length!==0&&A.df(A.cY(C.c.a8(d,q.gbm())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.dg(d,t,q.gbm()," ")
if(p===C.h.iY(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d08(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d08(o)
return k==null?j:"refund "+k+" "+C.h.ar(p,2)},
d08(d){var w,v=$.dFF(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.C(d,v," ")
u=$.dFU()
v=B.C(v,u," ")
u=B.b("[^a-z&' -]",!1,!1,!1)
v=B.C(v,u," ")
u=B.b("\\s+",!1,!1,!1)
w=C.c.U(B.C(v,u," "))
return w.split(" ").length>5?null:C.c.U(w+" "+t)},
eb0(d){var w,v=null,u=$.dFZ().b5(0,d),t=B.x(u,B.G(u).i("v.E"))
if(t.length===1){u=$.dFY()
u=u.b.test(d)}else u=!1
if(u)return C.b.gX(t).b[0]
if(t.length===1){u=$.dFX()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dFW().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.Fj().ad(w))return v
u=$.dG_()
if(!u.b.test(d)&&A.df(A.cY(d).a).length!==0)return v
return A.dfa(C.c.dg(d,C.b.gX(t).b.index,C.b.gX(t).gbm()," "))?C.b.gX(t).b[0]:v},
dfa(d){var w,v,u,t,s,r=B.d([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1,!1).b5(0,d),w=new B.dC(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.C(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eSo.j(0,r[1])?1:0
r=B.bd(r,s,null,x.N)
w=$.dG0()
return r.aO(0,w.gb7(w))},
ebe(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.c_(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
p=x.s
v=B.d([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1,!1)
t=q[2]
t.toString
t=u.b5(0,t)
t=new B.dC(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.d(C.b.aa(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aO(w,A.ekE())){q=q[0]
q.toString
return q}q=B.d([],p)
for(p=B.bj(w,0,x.N),u=J.a0(p.a),p=p.b,t=new B.bP(u,p);t.k();){r=t.c
r=r>=0?new B.c(p+r,u.gu()):B.a5(B.aW())
q.push(r.b+" "+v[r.a])}return C.b.aa(q,", ")},
dfk(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.WV.h(0,C.c.P(u,0,2))
if(t==null){w=D.WV.h(0,u[0])
w.toString
t=w}v=D.dLh.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
ebf(d,e){var w,v=$.dHv().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.ePn.j(0,w)&&J.a3u(d,new A.c_8(w))},
dfi(d,e){return C.b.B(d.a,new A.bZR(e))},
dfj(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bx(v)
break A}return w},
bx(d){var w=B.b("[^\\d.]",!1,!1,!1)
w=B.dn(B.C(d,w,""))
return w==null?0:w},
ebh(d,e){var w=new A.c03(),v=new A.c02(w),u=d+" "+e,t=$.d61(),s=!1
if(t.b.test(u)){t=$.ld()
if(!t.b.test(u)){t=$.dHK()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.ld()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.ebi(d,e,u,w,v)},
ebi(d,e,f,g,h){var w=$.dJb()
if(w.b.test(d)){w=$.dJw()
w=!w.b.test(e)}else w=!1
$.uh=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.uh=!1}},
ebg(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c01(),j=$.dGV().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dGT().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a8(d,C.c.bs(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iM(v)}v=u[4]
v.toString
v=A.bx(v)
return k.$2(w,v*(r?q:1))}p=$.dHi().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bx(v)/2)}o=$.dHS().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b5(0,B.C(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bx(v)*(q+1))}n=$.dIW().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bx(v))}m=$.dGy().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bx(v))}l=$.dGZ().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bx(v)
k=k[2]
k.toString
k=v<A.bx(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dfm(d,e){var w,v,u,t,s=B.aC(d),r=s==null||!s.e?null:$.dIL().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.aq(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.dg(e,0,r.gbm(),B.e(v[1])+B.e(v[2])+".00"):e},
Ek(d){var w,v,u,t,s,r,q
d=C.c.A(C.c.A(C.c.A(C.c.A(d,$.dJD(),new A.c_9()),$.dGl(),new A.c_a()),$.dGa(),new A.c_b()),$.dH4(),new A.c_c())
w=$.uh?null:A.df7(d)
if(w!=null)return w
v=$.uh?null:A.EB(d)
u=A.dfl(v==null?d:v)
if(u!==d)return u
t=$.d3h().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a8(d,s.length)
q=A.dfl(r)
return q===r?u:s+q},
dfl(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.atG(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(A.djf(d),$.dGE(),new A.c_d()),$.dGB(),""),$.dGm(),""),$.dGi(),new A.c_e()),$.dHJ(),""),$.dJs(),new A.c_f()),$.dJv(),new A.c_q()),$.dHg(),new A.c_B()),$.dHU(),new A.c_M()),$.dIJ(),new A.c_X()),$.dJn(),new A.c_Y()),$.dIM(),new A.c_Z()),$.dGr(),new A.c0_()),$.dH9(),new A.c00()),$.dJq(),new A.c_g()),$.dGX(),new A.c_h()),$.dHC(),""),$.dGn(),new A.c_i()),$.dJg(),new A.c_j()),$.dJu(),new A.c_k()),$.dHp(),""),$.dJr(),""),$.dH7(),new A.c_l()),$.dHs(),""),$.dIF(),new A.c_m()),$.dJC(),new A.c_n()),$.dHM(),"create it"),$.dGJ(),new A.c_o()),$.dJ3(),new A.c_p()),$.dIb(),new A.c_r()),$.dJt(),new A.c_s())),j=$.dGA().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.C("make those "+w+" into one","  "," ")}k=C.c.A(k,$.dHb(),new A.c_t())
v=$.dJR().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.df(A.cY(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.dfj(u)
t=w[3]
t.toString
s=u-A.bx(t)
if(s>0)k=B.e(w[1])+" "+C.h.ar(s,2)}r=$.dJd().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dIN().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.df(A.cY(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dGM().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.F(A.ebg(C.c.A(k,$.dH8(),new A.c_u())),$.dI2(),""),$.dH3(),"on the 1st"),$.dIY(),new A.c_v()),$.dIx(),new A.c_w()),$.dHu(),new A.c_x()),$.dIq(),new A.c_y()),$.dGK(),new A.c_z()),$.dHE(),new A.c_A()),$.dJS(),new A.c_C()),$.dIB(),new A.c_D()),$.dI6(),new A.c_E()),$.dJG(),new A.c_F()),$.dHO(),new A.c_G())
u=$.dHH()
w=C.c.A(C.c.A(C.c.A(B.ap(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(B.ap(C.c.F(C.c.F(C.c.A(B.C(w,u,""),$.dJL(),new A.c_H()),$.dGg(),""),$.dID(),"gas "),$.dI3(),new A.c_I(),null),$.dHD(),new A.c_J()),$.dJ5(),"split it "),$.dGs(),"between "),$.dJ_(),new A.c_K()),$.dGY(),"split it in half"),$.dHr(),new A.c_L()),$.dHT(),A.ekF()),$.dGU(),new A.c_N()),$.dGc(),new A.c_O()),$.dGC(),new A.c_P()),$.dHj(),new A.c_Q(),null),$.dJ4(),new A.c_R()),$.dJo(),new A.c_S()),$.dJk(),new A.c_T())
u=$.dJK()
w=B.C(w,u,"last Saturday")
u=$.dJJ()
k=C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(B.C(w,u,"weekly shop"),$.dGq(),"refund for bottles"),$.dHA(),"every month on the 31st"),$.dIj(),new A.c_U()),$.dGv(),"cashback"),$.dHe(),new A.c_V()),$.dJ6(),new A.c_W())
if(!$.uh)k=A.aoP(k)
o=$.dHZ().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dGp().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dIQ().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.df(A.cY(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ar(A.bx(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
aoP(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.c_7(),b3=$.dIo().q(b4)
if(b3==null)b3=$.dIe().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.df(A.cY(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jn(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jn(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dGS().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.df(A.cY(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jn(v,w)/2)}r=$.dIZ().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jn(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iM(w))}p=$.dIu().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jn(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.aoO(w))/100)}o=$.dIw().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jn(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.aoO(w))/100)}n=$.dGu().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bx(v)
u=w[1]
u.toString
t=v-A.bx(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dHm().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bx(v)
u=w[3]
u.toString
t=v-A.bx(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dIm().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bx(v)
v=t>0?t:A.aoO(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jn(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jn(v,w))}k=$.dIX().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dHf().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bx(v)
u=w[2]
u.toString
t=v-A.bx(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dGw().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bx(v)
u=w[3]
u.toString
t=v-A.bx(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dIS().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dHk().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dJ7().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jn(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iM(w))}e=$.dH5().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jn(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jn(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dHl().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jn(v,w)/2)}a0=$.dIk().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jn(v,q)
w=D.kx.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dI7().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jn(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aoO(w))/100)}a3=$.dI8().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jn(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aoO(w))/100)}a4=$.dI4().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jn(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jn(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dIp(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.c_6(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jn(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jn(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aZ(a8,null)
a8=b0==null?D.WP.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kx.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eRE.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dI5().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.df(A.cY(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jn(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jn(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.EB(b4)
return w==null?b4:w},
YT(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1,!1).b5(0,d),w=new B.dC(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cE(t))}return s},
c04(d,e){var w,v,u,t,s,r,q=$.dFH()
if(q.b.test(d)){q=$.cWt()
q=q.b.test(e)&&A.df(A.cY(e).a).length!==0}else q=!1
if(q)return!1
w=$.uh
$.d0r=$.uh=!0
q=d+" "+e
v=A.Ek(q)
u=A.aoP(v)
t=A.aoP(A.Ek(d))
s=A.aoP(A.Ek(e))
$.uh=w
$.d0r=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.ec4(d,e))return!0
r=A.YT(q)
return r.OG(A.YT(t))&&r.OG(A.YT(s))&&!r.OG(A.YT(u))},
aoO(d){var w=B.aZ(d,null)
if(w==null)w=D.dMP.h(0,d.toLowerCase())
return w==null?0:w},
jn(d,e){var w=A.bx(e),v=A.df(A.cY(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
ebc(d){return A.df(A.cY(d).a).length!==0},
ebd(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d61().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.c_(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
w=B.A(k8).i("o<1>")
v=B.x(new B.o(k8,new A.bZS(),w),w.i("v.E"))
if(v.length>1){u=B.d([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.aY(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bP=l0.bb=l0.bx=""
return new B.I(t,u,F.aO)}}k8=B.d([],x.R)
for(w=J.aX(l2),q=w.gH(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.c_5(l0,l2)
m=$.dIC().q(l3)
l=m==null?k4:l1.r5("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.b0(l2,new A.bZT())
k=B.aC(new B.o(q,new A.bZU(l),q.$ti.i("o<v.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a4(A.bx(k8)*100))}}q=$.dHw()
if(q.b.test(l3)){j=B.aC(w.b0(l2,new A.bZW()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([j],x.a))}i=B.aC(l2)
h=B.aC(l0.nl)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.nl.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1,!1)
o=l0.hC
if(!p.b.test(o)){q=$.dGh()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aW()
i.c=h.c
i.b=h.b
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([i],x.a))}g=B.aC(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dHB().q(l3)
if(f==null)f=$.d5Y().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bx(p)*100
q=p}else q=!1
if(q)l0.bQ="minus "+B.e(f.b[1])
q=$.dJj().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dJx()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bQ="and water bill "+e}q=$.dG9().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaF(l2))l0.bQ="make it "+d
q=$.dJ9()
if(q.b.test(l3)){q=B.aC(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bQ="monthly"
a0=B.aC(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dH0().q(l3)
q=$.dIr().q(l3)
a2=q==null?k4:q.b[1]
q=$.dG3().q(l3)
a3=q==null?k4:q.b[1]
a4=A.cY(l3).a
if(a4.length===1&&C.b.gX(a4).a===D.a1){q=C.b.gX(a4).e
if((q==null?0:q)>=100){q=C.b.gX(a4).e
q.toString
a5=q}else{q=C.b.gX(a4).d
a5=q}}else a5=0
a6=$.dGb().q(l3)
q=$.dGD().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dId()
if(q.b.test(l3))l0.bQ="twice"
q=$.dIa()
if(q.b.test(l3))l0.bQ=k5
q=$.dIK().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bQ="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a4(A.bx(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d65().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bx(b0)*100>Math.abs(k.a))l0.bQ="make it "+b0
q=$.dII().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bx(b1)*100<Math.abs(k.a))l0.bQ="minus "+b1
q=$.dJ2().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iM(b2))
b3=$.dIy().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iM(w)
k8=k8[2]
k8.toString
a9=w*C.h.a4(A.bx(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dIE().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.dfi(l1,o)){q=p[2]
q.toString
q=!C.c.ab(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bQ="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dJi().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bQ="delete "+b6
q=$.dHV().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.dfi(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bQ="put it under "+B.e(b8)
if(a2!=null&&A.bx(a2)*100<Math.abs(k.a))l0.bQ="make it "+a2
if(a3!=null&&A.bx(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a4(A.bx(a3)*100))
l0.bQ="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dHy()
p=l0.hC
q=q.b.test(p)&&!l0.oq}if(q){q=a6.b
l0.bQ=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a5(a5,100)===C.e.a5(q,100)}else q=!1
if(q)l0.bQ="make it "+C.h.ar(a5/100,2)
q=$.dGf()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.nl.length===0)l0.bQ="put it together"
q=$.dIh().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bH(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aW()
k.c=A.lk(b9)
return new B.I(l2,C.j,B.aI([k],x.a))}if(!(a7!=null&&C.b.B(B.d(k.c.toLowerCase().split(" "),x.s),new A.bZX(a7)))){q=$.dHd()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dIU().q(l3)
if(c0!=null)l0.bQ="scrap that, "+B.e(c0.b[1])
c1=$.d6_().q(l3)
if(c1!=null){q=c1.b
l0.bQ=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.nl.length===0){q=$.d66().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bQ="all "+B.e($.d66().q(l3).b[1])
if(w.gaF(l2)){q=$.dGk()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHo().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaF(l2))l0.bQ="no "+c2
q=$.dGQ()
if(q.b.test(l3)){q=$.d5X()
p=l0.hC
q=!q.b.test(p)}else q=!1
if(q)l0.bQ=k6
q=$.dIv().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d64()
p=l0.hC
q=q.b.test(p)}else q=!1
if(q)l0.bQ=c3+" percent off"
q=$.d64()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aC(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dIf().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a4(A.bx(c5)*100))
q=$.dIA().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a4(A.bx(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dGF()
if(q.b.test(l3)){q=B.d([],x.t)
for(p=B.b("\\d",!1,!1,!1).b5(0,l3),p=new B.dC(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.aq(c8,k4))}if(B.bj(q,0,x.S).aO(0,new A.bZY(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dJh()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dIg()
p=l0.hC
if(q.b.test(p)){q=$.d3m()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dJO().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a4(A.bx(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dIG().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bQ="no it was "+d1
q=$.dGj().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bQ="put that in a new category "+d2
d3=$.dHh().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bQ=k6
d4=$.dJz().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bx(d5)*100<Math.abs(c7.a))l0.bQ=d5+" of that was "+d6}q=$.dGO().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bQ="minus "+d7
q=$.dGz().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1,!1)
l0.bQ=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dHG(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fZ(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bQ=B.fZ(p,"{2}",q,0)
break}q=$.dHt().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.B($.dGx(),new A.bZZ(l3))&&l1.r5(l3)==null))q=e0!=null&&C.h.a4(A.bx(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHx()
if(!q.b.test(l3)){q=$.dJI()
if(q.b.test(l3)){q=$.dIs()
p=l0.hC
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dHL().q(l3)
e2=$.dJl().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.dfk(e1)
else{e2.toString
e3=1-A.dfk(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a4(Math.abs(c7.a)*e3))}q=$.dI1().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bQ="add a note "+e4
q=$.dIR()
if(q.b.test(l3))l0.bQ=k5
e5=new A.c_3(k8)
e6=$.dJa().q(l3)
e7=$.dHn().q(l0.hC)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a4(A.bx(q)*100)
p=e7.b[1]
p.toString
p=q*A.iM(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dJ1().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a4(A.bx(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d5Z().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bQ="delete "+B.e(e9.b[1])
f0=$.dH6().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dGI().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aW()
k8=f2.d
f2.d=B.ah(B.J(k8),B.U(k8),B.aa(k8)-1,0,0,0,0)
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([f2],x.a))}}f3=$.dHR().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a4(A.bx(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a4(A.bx(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dJc().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.o(k8,new A.c__(C.h.a4(A.bx(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gX(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a4(A.bx(q)*100))}}f6=$.dJB().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bx(k8)*100))}}f7=$.dJm().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a4(A.bx(q)*100))}}if(k8.length===2){q=$.dJF()
q=q.b.test(l3)}else q=!1
if(q)l0.bQ=k7
f8=$.dGP().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bQ="delete "+B.e(b5.b[1])
f9=$.dGN().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.df(A.cY(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bQ="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dJH().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a4(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a4(g1/A.iM(g0)))
g2=B.a3(new B.o(k8,new A.c_0(),x.i))
if(g2!=null){q=$.dG5()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.bv(k8,x.a))}g3=$.dHP().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a4(A.bx(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bx(k8)*100))}}g4=$.dHQ().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a4(A.bx(q)*100))}}g6=$.dJe().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a4(A.bx(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a4(A.bx(q)*100))
return new B.I(l2,C.j,B.aI([g7,g8],x.a))}}g9=$.dHN().q(l3)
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
return new B.I(l2,C.j,B.aI([g7,g8],x.a))}}h0=$.dHY().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bQ=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dGo()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dJy().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bQ=k6
if(k8.length>1){h2=$.dI_().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bQ="delete "+h3
f=$.dH_().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bQ="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dH2().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bQ=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dJE().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.df(A.cY(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aW()
k8=q[2]
k8.toString
k.c=A.lk(k8)
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([k],x.a))}}b0=$.dHI().q(l3)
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
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dJp().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dIH().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aW()
k8=h9.b[2]
k8.toString
i0.c=A.lk(k8)
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dJU()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a5(i1,10))
q=$.dJT()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dJM()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dJQ().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dJ0().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a4(A.bx(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dJA().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a4(A.bx(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHW()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aW()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([c7],x.a))}i3=$.dG8().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.o(new B.i6(w.jp(l2,new A.c_1(),x.T),q),new A.c_2(i3),q.i("o<v.E>")))
if(l!=null)l0.bQ=B.e(i3.b[1])+" in a new category "+l}q=$.dHc().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a4(A.bx(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dGd().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d5X()
p=l0.hC
q=q.b.test(p)}else q=!1
if(q)l0.bQ="delete "+i5
q=$.dIi()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1,!1)
p=l0.hC
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHq()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dHF().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a4(A.bx(i6)*100)===C.b.cd(k8,0,new A.bZV(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dG7().q(l0.hC)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dGe()
q=q.b.test(l3)}else q=!1
if(q)l0.bQ=l3+" "+i7
q=$.dJf()
if(q.b.test(l3)&&k8.length>1)l0.bQ=k7
k8=$.dGt().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.ab(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aW()
c7.c=A.lk(d6)
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([c7],x.a))}k8=$.dGG().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bQ="that was "+(C.c.ab(i8,"the ")?"on ":"")+i8
k8=$.dGH()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aW()
c7.d=B.ah(B.J(i9),B.U(i9),B.aa(i9)-1,0,0,0,0)
l0.bP=l0.bb=l0.bx=""
return new B.I(l2,C.j,B.aI([c7],x.a))}k8=$.dIz().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a4(A.bx(j0)*100))
k8=$.dIn().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iM(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dJN()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dGR()
if(k8.b.test(l3))l0.bQ=k6
j2=$.dHz().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bQ="minus "+B.e(q==null?k8[2]:q)}k8=$.dIV()
if(k8.b.test(l3))l0.bQ="start over"
k8=$.dIl().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a4(A.bx(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dIT().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bQ="no it was "+j5
k8=$.dG4()
q=l0.hC
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dJ8().q(l3):k4
k8=$.dIt().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iM(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dJP().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a4(A.bx(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dI9().q(l3)
if(j9!=null){k8=j9.b
l0.bQ="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dH1()
if(k8.b.test(l3)){a9=l0.jk
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dIc()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bQ="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dHa().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a4(A.bx(k0)*100))
k8=$.dHX()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dGW().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a4(Math.abs(c7.a)/k8))}k8=$.dIO().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.df(A.cY(k2).a).length!==0)l0.bQ=k2+" "+C.h.ar(Math.abs(c7.a)/100,2)
k3=$.dIP().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.df(A.cY(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ar(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ar(A.bx(a9)/2,2)
l0.bQ=B.e(w)+" "+k8}return k4},
w(d){return B.b(d,!1,!1,!1)},
iM(d){var w=B.aZ(d,null)
if(w==null)w=D.WP.h(0,d.toLowerCase())
return w==null?0:w},
d0g(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dKo()
if(q.b.test(e)){q=$.dKv()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dLo()
if(q.b.test(e)){w=$.uh
$.uh=!0
v=A.aoP(A.Ek(d))
$.uh=w
q=!A.YT(d).OG(A.YT(v))}else q=!1
if(q)return!1
q=C.c.U(d)
u=C.c.U(e)
t=q+" # "+u
if(f){s=$.dKq()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.B($.dLi(),new A.c0J(t))&&!A.ebu(d,e))return!0
if(A.ebh(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1,!1)
if(!q.b.test(e)&&A.c04(d,e))return!0
q=$.pY()
if(!q.b.test(e))return!1
q=$.dL_().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1,!1)
q=q.b.test(r)&&A.df(A.cY(r).a).length!==0}else q=!1
return q},
ebu(d,e){var w,v,u=$.dLj()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.df(A.cY(d).a)
v=A.df(A.cY(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
ebs(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1,!1),"2 times"),o=g.b,n=J.ak(o)
if(n.gt(o)===1){w=$.d6d()
w=w.b.test(p)}else w=!1
if(w)d.lz=p
w=g.a
v=J.ak(w)
if(v.gt(w)===f.length){u=$.dLr()
u=u.b.test(h)}else u=!1
if(u){u=B.bj(w,0,x.a)
t=B.G(u)
d.no=new B.eo(new B.o(u,new A.c0S(f),t.i("o<v.E>")),new A.c0T(),t.i("eo<v.E,k>")).cd(0,-1,new A.c0U(),x.S)}u=!1
if(n.ga3(o)){t=g.c
if(t.gt(t)===1){t=$.a3k()
if(t.b.test(h)){u=$.pY()
u=!u.b.test(h)}}}if(u)d.dX=v.bs(w,g.c.gX(0))
if(n.gt(o)===1){o=$.dKh()
o=o.b.test(h)}else o=!1
if(o)d.kr=!0
s=d.ee
d.ee=""
if(s.length!==0){d.ly=s
return}o=!0
if(f.length!==0)if(!d.fj)if(v.gt(w)===f.length){n=$.dLu()
if(!n.b.test(h)){o=$.axG()
o=o.b.test(h)||!e.eY(h)}}if(o)return
o=B.d([],x.t)
for(n=B.bj(w,0,x.a),u=J.a0(n.a),n=n.b,t=new B.bP(u,n);t.k();){r=t.c
r=r>=0?new B.c(n+r,u.gu()):B.a5(B.aW())
q=r.a
if(!A.Bg(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gX(o)].c.length!==0&&v.h(w,C.b.gX(o)).c!==f[C.b.gX(o)].c&&v.h(w,C.b.gX(o)).a===f[C.b.gX(o)].a
d.nm=n
if(o.length!==0&&!n)return
d.ly=h
d.mI=f},
ebp(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.eV.length===0?m:$.dLt().q(f)
if(l!=null){w=l.b
d.bQ=B.e(w[1])+"."+B.e(w[2])}w=$.a3k()
if(w.b.test(f))return!1
v=$.dKc().q(f)
u=$.dKb().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cY9(e,w)
if(s.length<2)return!1
w=B.d([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.eV=w
d.bP=d.bb=d.bx=""
return!0}w=$.d67().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eY(o))return!1
n=C.c.F(d.bx,". ","")
if(d.eV.length===0&&n.length===0)return!1
w=B.d([],x.s)
r=d.eV
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.cY9(e,C.b.aa(w," and "))
if(s.length<2)return!1
d.eV=s
d.bP=d.bb=d.bx=""
return!0},
El(d,e){var w,v=A.cY(e).a,u=B.a3(new B.o(v,new A.c08(),B.A(v).i("o<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
ebk(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dKp().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.c0u()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bQ=B.e(v[5])+" "+C.h.ar(s,2)
return d3}}r=d5.ox
q=d5.np
p=d5.hD
d5.ox=null
d5.np=!1
d5.hD=""
w=J.aX(d7)
o=B.aC(w.b0(d7,new A.c0b()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dKP()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bt(r.b)
d5.bP=d5.bb=d5.bx=""
return new B.I(d7,C.j,B.aI([n],x.a))}v=$.dLE()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dLF().q(d8)
if(m==null)m=$.dLl().q(d8)
l=$.dKF().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.El(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.ox=new B.c(w.bs(d7,o),j)
o.db=null
o.db=o.aW()
o.bt(s)
d5.bP=d5.bb=d5.bx=""
return new B.I(d7,C.j,B.aI([o],x.a))}}if(q){v=$.dKs()
v=v.b.test(d8)}else v=!1
if(v){d5.np=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dKx().q(d8)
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
s=A.El(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.np=!0
d5.jk=s
d5.bP=d5.bb=d5.bx=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.iT
v=!1
if(f!=null)if(d5.i3.length!==0)if(f<w.gt(d7))if(C.b.aO(d5.i3,new A.c0c(d7))){v=$.d6e()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.d([],x.R)
for(u=d5.i3,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bt(C.b.cd(v,Math.abs(n.a),new A.c0d(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.i3=B.d([],x.t)
d5.iT=null
d5.oq=!1
d5.bP=d5.bb=d5.bx=""
w=B.aI([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.dX
a1=d5.bC
a2=d5.dP
d5.dX=-1
d5.bC=!1
d5.dP=""
a3=$.dKL().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.El(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aW()
o.bt(s)
d5.bP=d5.bb=d5.bx=""
return new B.I(d7,C.j,B.aI([o],x.a))}}a4=d5.ie
d5.ie=""
if(a4.length!==0){s=$.cWv().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.El(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bP=d5.bb=d5.bx=""
d5.bQ=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dLx().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eY(a5)){d5.ie=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.lz
d5.lz=""
a7=a6.length===0?d3:$.dKO().q(d8)
if(a7!=null){v=$.d6d().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.dg(a6,u,u+v,t)
s=E.p6(d6.aY(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aW()
o.bt(Math.abs(s.a))
d5.lz=a8
d5.bP=d5.bb=d5.bx=""
return new B.I(d7,C.j,B.aI([o],x.a))}}a9=$.dK6().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vn(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.c0m(b1))){v=B.d([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aW()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bP=d5.bb=d5.bx=""
return new B.I(d7,C.j,B.bv(v,x.a))}}v=$.dK9()
if(v.b.test(d8)){d5.bC=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dKX()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dJV().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.El(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f7(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dLv().q(d8)
if(b4!=null)d5.bQ="rounded up to "+B.e(b4.b[1])
b5=new A.c09(d7)
b6=new A.c0a(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dK0().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.aY(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.d([w.h(d7,a0)],x.R),new A.c0n(b8))}b9=$.dKH().q(d8)
if(b9!=null){c0=w.b0(d7,new A.c0o()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bP=d5.bb=d5.bx=""
return d6.aY(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dL6().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vn(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.c0p(b0))
u=$.d68()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.c0q())}u=$.dLd()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.lY
if(v.length===0){v=B.d([],x.R)
c2=v}else{v=A.dfo(v)
u=B.A(v).i("iA<1,aO>")
v=B.x(new B.iA(v,b5,u),u.i("v.E"))
c2=v}}if(J.aD(c2)!==0){d5.lY=""
return b6.$2(c2,new A.c0r())}}v=$.a3k()
u=!1
if(!v.b.test(d8)){v=$.dKn()
if(v.b.test(d8)){v=$.dKY()
if(!v.b.test(d8))if(d6.eY(d8)){v=$.dLp()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.fN
d5.fN=!1
if(c3){v=$.pY()
v=v.b.test(d8)}else v=!1
if(v){s=$.cWv().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.El(o,v)
if(c0>0)return b6.$2(B.d([o],x.R),new A.c0s(c0))}}v=$.dLy()
if(v.b.test(d8)){d5.fN=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.c0v()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dKg().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.fN=!0
c0=Math.abs(o.a)
f=C.e.a5(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.d([o],x.R),new A.c0t(f,c0))}v=$.dK4()
if(v.b.test(d8))return b6.$2(B.d([o],x.R),new A.c0e())
c5=$.dKQ().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vn(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vn(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.d([o],x.R),new A.c0f(b0))
if(v)return b6.$2(B.d([o],x.R),new A.c0g(c5))}v=$.dL1()
if(v.b.test(d8)){v=B.d([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.c0h())}c6=$.dLe().q(d8)
v=B.d([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aO(v,new A.c0i())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.dg(d8,c7.index,c6.gbm(),"the "+n.c)
d5.bQ=d8}c8=$.dLA().q(d8)
if(c8!=null){n=B.aC(w.b0(d7,new A.c0j(c8)))
if(n!=null){d8=C.c.dg(d8,c8.b.index,c8.gbm(),"the "+n.c)
d5.bQ=d8}}v=$.dKm().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.du(d7,new A.c0k(c9))
v=B.d([],x.s)
u=w.dU(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b0(u,u.gt(0),t.i("b0<aM.E>"))
t=t.i("aM.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.hD=C.b.gX(v).toLowerCase()
if(v.length>1)d5.lY=C.b.aa(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dKW().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.dP=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dKV().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.c0l(d2))){if(a2.length!==0){d5.bQ="the "+d2+" "+a2
return d3}d5.hD=d2}return d3},
ebt(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dKN()
if(c5.b.test(c9))c6.bQ="new category"
w=A.ebd(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.d([],c5)
for(u=J.aX(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c0X(v)
if(v.length!==0){p=$.dKu().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dKt().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iM(C.b.gG(o.split(" ")))
m=n===0?v:B.bd(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aD(m)>1){for(c5=J.a0(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aW()
u=v.a
t=Math.abs(C.h.a4(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bP=c6.bb=c6.bx=""
return new B.I(c8,C.j,B.bv(m,x.a))}}l=$.dKa().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bQ=k+" was "+B.e(l.b[3])
t=$.dKA().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bQ="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dKT().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bQ="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bQ="that was "+B.e(t[2])+"'s treat"}}h=$.dKG().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bQ="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dKE().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bQ="no it was "+g
f=$.dL2().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bQ="delete "+e
t=$.dK1().q(c9)
d=t==null?c4:t.b[1]
t=$.dLa().q(c6.hC)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bQ=a0+" "+d
a1=C.b.gG(v)
a2=$.dLg().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.El(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aW()
a1.bt(a3)
c6.bP=c6.bb=c6.bx=""
return new B.I(c8,C.j,B.aI([a1],x.a))}}}a5=B.aC(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dKK()
v=v.b.test(c9)}if(v){a1=E.p6(c7.aY(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bP=c6.bb=c6.bx=""
v=B.x(u.fJ(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.d([a1],c5),F.aO)}}if(u.ga3(c8)){v=$.d6g()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d6g().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.c0V(a6)))c6.bQ="delete "+a6
a7=c6.ow
c6.ow=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pY()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aY(C.j,"lunch "+c9,d0).b
v=J.ak(a3)
if(v.gt(a3)===1){a1.bt(Math.abs(v.gX(a3).a))
c6.bP=c6.bb=c6.bx=""
return new B.I(c8,C.j,B.aI([a1],x.a))}}a8=$.dLq().q(c9)
if(a8!=null)c6.bQ="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dK7().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dn(t)
b0=C.h.ar((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bQ=v}b1=c6.ov
c6.ov=C.pA
v=$.dLz()
if(v.b.test(c9)){v=B.d([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.ov=v}v=$.dK5().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bj(c8,0,v),s=J.a0(v.a),v=v.b,r=new B.bP(s,v);r.k();){b3=r.c
b3=b3>=0?new B.c(v+b3,s.gu()):B.a5(B.aW())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c5(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bP=c6.bb=c6.bx=""
return new B.I(c8,C.j,t)}}b4=B.aC(u.b0(c8,new A.c0W()))
v=$.dLb().q(c9)
if(v==null)v=$.dKf().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dKw().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vn(s,"")
s=t[2]
s.toString
b8=c7.vn(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eY(b3)){r=t[2]
r.toString
r=c7.eY(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a5(o,2)
c0=b4.aW()
c0.db=null
c0.bt(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lk(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fB(b8)
b4.db=null
b4.db=b4.aW()
b4.bt(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lk(v)}else b4.fB(b7)
c6.bP=c6.bb=c6.bx=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.d([c0],c5),B.aI([b4],v))}}t=b5==null
if(t){s=$.dJZ().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a3(c7.aY(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aW()
a1.db=null
a1.d=c2
c6.bP=c6.bb=c6.bx=""
c6.ow=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.d([a1],c5),B.H(v))}c5=B.d([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.J(t)===B.J(c2)&&B.U(t)===B.U(c2)&&B.aa(t)===B.aa(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aW()
a1.e=!1}c6.bP=c6.bb=c6.bx=""
return new B.I(c8,C.j,B.bv(c5,x.a))},
ebr(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bQ=C.c.A(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1,!1),new A.c0O())
w=$.dK3()
if(w.b.test(a2)){w=$.d6e()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dq(a1)){w=$.dK2()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.axH()
if(w.b.test(a2))return d.eV.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.B(a1,new A.c0P())){u=B.b("[$\xa3\u20ac]",!1,!1,!1)
if(!u.b.test(a2)){u=$.dK8()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1,!1)
v=v.b.test(a2)||!C.b.B(A.df(A.cY(a2).a),new A.c0Q())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.ebk(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bQ
s=d.mJ
d.mJ=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bQ="of that "+s+" "+a2
return e}r=$.dKi().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.mJ=v
w=w[1]
w.toString
d.bQ=w
return e}if(A.ebp(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.ebt(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.ot
v=$.dKj()
d.ot=v.b.test(a2)
if(p){v=$.dKU()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.b0(a1,new A.c0R())
o=B.x(v,v.$ti.i("v.E"))
n=B.aC(o)
m=d.ou
v=$.dKe()
d.ou=v.b.test(a2)
l=d.nn
v=$.dJY().q(a2)
v=v==null?e:v.b[1]
d.nn=v==null?"":v
k=d.no
d.no=-1
j=$.dKZ().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bt(h-C.h.a4(h/w))
d.bP=d.bb=d.bx=""
return new B.I(a1,C.j,B.aI([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dJX().q(a2)
if(g!=null)d.bQ="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dLD()
if(!v.b.test(a2)){v=$.dLc()
v=v.b.test(a2)}else v=!0
if(v){d.bP=d.bb=d.bx=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dLC()
if(v.b.test(a2))d.bQ="add a note"
f=m?$.dKd().q(a2):e
if(f!=null)d.bQ="no, on the "+B.e(f.b[1])}v=A.ebo(d,a0,a1,a2,a3)
if(v==null)v=A.ebl(d,a0,a1,a2,a3)
if(v==null)v=A.ebj(d,a0,a1,o,a2,a3)
if(v==null)v=A.ebm(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.ebn(d,a0,a1,n,a2,a3)}else w=v
return w},
ebl(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.jF
d.jF=null
w=d.ly
d.ly=""
v=$.dL9()
if(v.b.test(a1)){d.jF=D.e7R
d.bP=d.bb=d.bx=""
return new B.I(a0,C.j,B.H(x.a))}v=J.ak(a0)
if(v.ga3(a0)&&f==null)return g
u=f!=null
if(u){t=$.dLB()
t=t.b.test(a1)}else t=!1
if(t){d.jF=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d69()
if(v.b.test(a1)){v=e.aY(C.j,w+" "+a1+" "+s,a2).b
if(J.di(v)){d.bP=d.bb=d.bx=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cWu().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d3k()
u=!0
if(!v.b.test("and "+r)){v=$.d6a()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.jF=new B.c(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d6f().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1,!1),"")
if(e.eY(q)){d.jF=new B.c(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2W()
t=d.bx
if(u.b.test(t)){u=$.d69()
u=!u.b.test(a1)&&e.eY(a1)}else u=!1
if(u){d.jF=new B.c(C.c.F(d.bx,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1,!1),""),a1)
d.bP=d.bb=d.bx=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dKB().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.jF=new B.c(v,"")
d.bP=d.bb=d.bx=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.mI.length===v.gt(a0)){u=new A.c0w(a0,d)
o=$.d6a().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.jF=new B.c(v,w)
d.bP=d.bb=d.bx=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cWu().q(a1)
n=t==null?g:t.b[1]
if(d.nm&&n!=null&&e.eY(n))d.ee=n
t=$.pY()
if(t.b.test(a1))t=d.nm||A.ebq(w,a0,a1)
else t=!1
if(t){t=e.aY(C.j,w+" "+a1,a2).b
if(J.di(t)){d.bP=d.bb=d.bx=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d67().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.eY(m)){u=$.axG()
u=!u.b.test(m)&&!v.B(a0,new A.c0x(m))}if(u){d.jF=new B.c("",m)
d.bP=d.bb=d.bx=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aC(v.b0(a0,new A.c0y()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dKM().q(a1)
k=u==null?g:u.b[1]
u=$.dKl().q(a1)
j=u==null?g:u.b[1]
i=e.d_("present")
u=!1
if(k!=null)if(e.eY(k))if(!v.B(a0,new A.c0z(k))){v=$.axG()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.c("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dKr()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.c("","present for "+j):g}if(f!=null){d.jF=f
d.bP=d.bb=d.bx=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d6f().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eY(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.jF=new B.c("",v)
d.bP=d.bb=d.bx=""
return new B.I(a0,C.j,B.H(x.a))}return g},
ebq(d,e,f){var w,v,u,t=C.c.c_(d.toLowerCase(),B.b("[^a-z&]+",!1,!1,!1)),s=B.A(t).i("o<1>"),r=B.bv(new B.o(t,new A.c0K(),s),s.i("v.E"))
t=r.px(D.ePw)
if(!t.gaF(t)){t=B.b("[a-z] and [a-z]",!1,!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1,!1),"")
t=t.b.test(s)||J.dm(e,new A.c0L(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1,!1)
if(t.b.test(f))return!0
t=A.cY(f).a
w=B.a3(new B.o(t,new A.c0M(),B.A(t).i("o<1>")))
t=B.aC(J.bM(e,new A.c0N()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dfo(d){var w=B.b("[^a-z& ,-]",!1,!1,!1)
w=C.c.c_(B.C(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1,!1))
w=new B.ar(w,new A.c0H(),B.A(w).i("ar<1,j>")).n_(0,new A.c0I())
w=B.x(w,w.$ti.i("v.E"))
return w},
dfn(d,e){var w=A.dfo(e)
return w.length>1&&C.b.aO(w,new A.c0G(d))},
ebj(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.lY
d.lY=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1,!1),"except")
v=$.d68()
if(v.b.test(h)){d.bP=d.bb=d.bx=""
return e.aY(f,"delete "+w,i)}u=C.c.F(h,$.dKz(),"were ")
v=$.dJW()
if(v.b.test(u)){v=$.d6b()
v=!v.b.test(p)}else v=!1
if(v){d.bP=d.bb=d.bx=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1,!1)
return e.aY(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a3k()
if(v.b.test(h)&&A.dfn(g,p))d.bQ=p+" "+h}if(g.length>1&&A.dfn(g,h)){d.lY=C.c.U(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dLh()
s=$.cWu().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d6b().q(h)
if(r!=null){d.lY="the "+B.e(r.b[1])
return q}if(!v){v=$.dLw()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.lY=v
return new B.I(f,C.j,B.H(x.a))},
ebo(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dKI().q(g)
if(o!=null){w=o.b[2]
d.or=B.d([w==null?"":w,"","",""],x.s)
w=B.d([],x.R)
for(v=J.a0(f);v.k();)w.push(v.gu().aW())
d.os=w
return p}u=d.or
if(u.length===0)return p
d.or=C.p
t=$.dLf().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.r5("move 1 to "+B.e(v[1]))!=null&&e.r5("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.or=B.d([w,r,v,"fixed"],x.s)
return A.d0f(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a3k()
v=!v.b.test(g)&&e.r5("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.U(g)
w[3]="fixed"
d.or=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.d0f(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.r5("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.or=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.d0f(d,e,f,h)},
d0f(d,e,f,g){var w,v,u,t=d.or,s=B.d([],x.R)
for(w=d.os,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aW())
w=B.d(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aY(s,C.b.aa(w," "),g).b
if(J.dq(s))return null
d.bP=d.bb=d.bx=""
w=x.a
v=B.x(J.Fl(f,d.os.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
ebm(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.kU
d.kU=null
w=Date.now()
w=new A.c0B(new B.a_(w,0,!1))
if(k!=null&&k.a<J.aD(f)){v=J.cp(f,k.a)
u=$.d3n().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iM(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.kU=k
d.bP=d.bb=d.bx=""
return new B.I(f,C.j,B.aI([v],x.a))}s=$.cVH()
if(s.b.test(g)){v.bt(k.b)
v.z=null
d.bP=d.bb=d.bx=""
return new B.I(f,C.j,B.aI([v],x.a))}}r=$.dL8().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iM(s)}if(t<2||t>60)return null
p=C.c.U(C.c.dg(g,r.b.index,r.gbm(),""))
s=B.b("[a-z0-9]",!1,!1,!1)
o=s.b.test(p)?d.MW(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.ak(s)
n=o.a
m=q.gaF(s)?J.a3v(n,q.gG(s)):J.e_V(n,new A.c0A())
if(m<0)return null
v=J.cp(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.kU=new B.c(m,l)}d.bP=d.bb=d.bx=""
w=B.bv(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
ebn(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c0E(a7,a4,a6),a3=a4.kr
a4.kr=!1
if(a3){w=$.dKy().q(a8)
w=w==null?a1:w.b[1]
v=A.iM(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bx.length===0&&a7.c.length!==0){w=$.dKJ().q(a8)
w=w==null?a1:w.b[1]
u=A.iM(w==null?"":w)
if(u>1&&a7===J.hx(a6))return a2.$1(u)
a2=$.dL3()
if(a2.b.test(a8)){a4.kr=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.j6===0){a2=$.dKk()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dLm().q(a8)
if(t!=null){a4.bQ=B.e(t.b[1])+" percent off"
return a1}s=$.dLn().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eY(a2)}}if(a2)s=a1
p=a4.j6
a4.j6=0
a2=$.d5Z().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dm(a6,new A.c0C(o))){a4.bQ="delete "+o
return a1}n=$.dKD().q(a8)
if(n==null)n=s
m=$.dL4().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cWv().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.j6=!a2?-1:1
a4.bP=a4.bb=a4.bx=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.cY(w).a
j=B.a3(new B.o(w,new A.c0D(),B.A(w).i("o<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a4(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aW()
a7.bt(k?i+h:i-h)
w=a4.bP=a4.bb=a4.bx=""
r=J.a3v(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.iS=new B.aF(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aI([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dKC().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iM(w)
a2=a2[2]
a2.toString
a2=C.c.ab(a2,"y")?12:1
e=u.c
a7.z=new B.fc(u.a,u.b,e,B.ah(B.J(e),B.U(e)+w*a2,B.aa(e)-1,0,0,0,0),u.e)
a4.bP=a4.bb=a4.bx=""
return new B.I(a6,C.j,B.aI([a7],x.a))}a2=$.dKS().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aZ(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.az&&d>0&&d<32){w=Date.now()
e=A.d1X(new B.a_(w,0,!1),d)
a7.z=new B.fc(u.a,u.b,e,a2,!0)
a4.bP=a4.bb=a4.bx=""
return new B.I(a6,C.j,B.aI([a7],x.a))}a0=$.dL7().q(a8)
if(a0!=null)a4.bQ="until "+B.e(a0.b[1])
return a1},
EB(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d0r){w=$.dM6()
if(!w.b.test(d)){w=$.ay9()
if(!(!w.b.test(d)&&B.b(m,!1,!1,!1).b5(0,d).gt(0)<2)){k=$.d6j()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dM7().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.EB(C.c.a8(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1,!1)
k=B.C(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1,!1)
k=B.C(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1,!1)
t=B.C(k,w,"5")
s=$.dMb().q(t)
r=$.dMa().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dfH(q)){k=$.ay9()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.EB(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dfH(q)){k=$.ay9()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.EB(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dM8()
t=C.c.A(t,k,new A.cau())
p=$.dM4().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1,!1).b5(0,d).gt(0)===1){l=o.b
return C.c.dg(d,l.index,o.gbm(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ap(t,$.dMd(),new A.cav(l),n)+" "
u=new A.c9v(k,k).aJM()
return u==null?n:u+l.a},
ec4(d,e){var w,v=$.d6j()
if(!v.b.test(e)){v=B.b("\\d",!1,!1,!1)
v=!v.b.test(d)||A.EB(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dM1()
if(v.b.test(e)){v=$.dMc()
return v.b.test(d)}v=$.dM5()
w=!1
if(v.b.test(d))if(A.EB(d)==null)if(A.EB(e)==null){v=$.dM3()
v=!v.b.test(e)&&A.df(A.cY(e).a).length===0}else v=w
else v=w
else v=w
return v},
dfH(d){var w=$.ay9()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1,!1)
w=!w.b.test(d)&&A.df(A.cY(d).a).length!==0}else w=!1
return w},
a7Z(){var w=x.s,v=x.R
return new A.P_(B.d([],w),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],x.t),C.p,B.d([],v),B.d([],v),C.pA,B.d([],w),B.d([],v),B.d([],v),C.j,F.pE,C.j,C.p,C.p)},
e39(d){return C.b.aO(d,new A.aIF())},
cY9(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.ld()
if(h.b.test(e))return C.p
w=A.cY(e).a
v=A.df(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.b.b3(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.bX){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.d([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.b.b3(w,q,q+s.b)
h.push(new B.ar(q,new A.aIQ(),B.A(q).i("ar<1,j>")).aa(0," "))}r=B.H(x.T)
for(q=B.bj(h,0,x.N),p=J.a0(q.a),q=q.b,m=new B.bP(p,q);m.k();){l=m.c
l=l>=0?new B.c(q+l,p.gu()):B.a5(B.aW())
k=d.d_(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.o(v,new A.aIR(),B.A(v).i("o<1>")).gt(0)
i=w.length>C.b.cd(v,0,new A.aIS(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
d9T(d){var w=A.cY(d).a,v=A.Gw(A.df(w),w)
return $.e3a.j(0,v==null?null:B.a3(v.e.a))},
e3b(d,e,f){var w,v,u,t=null,s=$.dmL().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eY(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.r5(v)!=null)return t
w=w[1]
w.toString
u=B.aC(d.aY(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
P0(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
Bg(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc3()
v=e.z
if(w==(v==null?u:v.gc3())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.J(w)===B.J(v))if(B.U(w)===B.U(v))if(B.aa(w)===B.aa(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e3c(d,e){var w,v=B.aC(e)
if(v==null||A.cD8(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d9S(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d3o()
q=!q.b.test(p)&&A.df(A.cY(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dm9().q(g)
u=u==null?null:u.b[1]
o=B.aZ(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bj(w,0,x.a),r=J.a0(u.a),u=u.b,q=new B.bP(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.c(u+m,r.gu()):B.a5(B.aW())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.ld()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b5(j,n).gt(0)===1}if(m)t+=3}if(J.dq(e.b)){w=e.c
w=w.ga3(w)&&C.b.B(A.cY(f).a,new A.aIE())}else w=!1
if(w)++t
return A.cD8(g)?t+1:t},
ekA(d){var w=A.cY(d)
A.a2x(w,new B.a_(Date.now(),0,!1),!1)
if(!C.b.B(w.a,new A.cDi()))return!0
return A.cD8(d)},
cD8(d){var w=B.b("[\\s.,!?]+$",!0,!1,!1),v=C.c.U(B.C(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1,!1)
return w.b.test(v)},
ekv(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1,!1)
return w.b.test(d)},
ekz(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1,!1).q(d)
return w==null?null:w.b[1]},
ekw(d){var w=$.d3i()
return w.b.test(d)},
eky(d){var w=$.pY(),v=!0
if(!w.b.test(d)){w=$.d3p().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
ekx(d){var w=$.d3f()
if(!w.b.test(d)){w=$.d3g()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1,!1)
w=w.b.test(d)}else w=!0
return w},
bV2:function bV2(){},
bV3:function bV3(){},
bV4:function bV4(){},
bVf:function bVf(){},
bVq:function bVq(){},
bVB:function bVB(){},
bVM:function bVM(){},
bVN:function bVN(){},
bVO:function bVO(){},
bVP:function bVP(){},
bVQ:function bVQ(){},
bV5:function bV5(){},
bV6:function bV6(){},
bV7:function bV7(){},
bV8:function bV8(){},
bV9:function bV9(){},
bVa:function bVa(){},
bVb:function bVb(){},
bVc:function bVc(){},
bVd:function bVd(){},
bVe:function bVe(){},
bVg:function bVg(){},
bVh:function bVh(){},
bVi:function bVi(){},
bVj:function bVj(){},
bVk:function bVk(){},
bVl:function bVl(){},
bVm:function bVm(){},
bVn:function bVn(){},
bVo:function bVo(){},
bVp:function bVp(){},
bVr:function bVr(){},
bVs:function bVs(){},
bVt:function bVt(){},
bVu:function bVu(){},
bVv:function bVv(){},
bVw:function bVw(){},
bVx:function bVx(){},
bVy:function bVy(){},
bVz:function bVz(){},
bVA:function bVA(){},
bVC:function bVC(){},
bVD:function bVD(){},
bVE:function bVE(){},
bVF:function bVF(){},
bVG:function bVG(){},
bVH:function bVH(){},
bVI:function bVI(){},
bVJ:function bVJ(){},
bVK:function bVK(){},
bVL:function bVL(){},
bV0:function bV0(d){this.a=d},
bV1:function bV1(){},
bUX:function bUX(){},
bVR:function bVR(d){this.a=d},
bVS:function bVS(){},
bUY:function bUY(){},
bUZ:function bUZ(){},
bX9:function bX9(){},
c_8:function c_8(d){this.a=d},
bZR:function bZR(d){this.a=d},
c03:function c03(){},
c02:function c02(d){this.a=d},
c01:function c01(){},
c_9:function c_9(){},
c_a:function c_a(){},
c_b:function c_b(){},
c_c:function c_c(){},
c_d:function c_d(){},
c_e:function c_e(){},
c_f:function c_f(){},
c_q:function c_q(){},
c_B:function c_B(){},
c_M:function c_M(){},
c_X:function c_X(){},
c_Y:function c_Y(){},
c_Z:function c_Z(){},
c0_:function c0_(){},
c00:function c00(){},
c_g:function c_g(){},
c_h:function c_h(){},
c_i:function c_i(){},
c_j:function c_j(){},
c_k:function c_k(){},
c_l:function c_l(){},
c_m:function c_m(){},
c_n:function c_n(){},
c_o:function c_o(){},
c_p:function c_p(){},
c_r:function c_r(){},
c_s:function c_s(){},
c_t:function c_t(){},
c_u:function c_u(){},
c_v:function c_v(){},
c_w:function c_w(){},
c_x:function c_x(){},
c_y:function c_y(){},
c_z:function c_z(){},
c_A:function c_A(){},
c_C:function c_C(){},
c_D:function c_D(){},
c_E:function c_E(){},
c_F:function c_F(){},
c_G:function c_G(){},
c_H:function c_H(){},
c_I:function c_I(){},
c_J:function c_J(){},
c_K:function c_K(){},
c_L:function c_L(){},
c_N:function c_N(){},
c_O:function c_O(){},
c_P:function c_P(){},
c_Q:function c_Q(){},
c_R:function c_R(){},
c_S:function c_S(){},
c_T:function c_T(){},
c_U:function c_U(){},
c_V:function c_V(){},
c_W:function c_W(){},
c_7:function c_7(){},
c_6:function c_6(d){this.a=d},
bZS:function bZS(){},
c_5:function c_5(d,e){this.a=d
this.b=e},
bZT:function bZT(){},
bZU:function bZU(d){this.a=d},
bZW:function bZW(){},
bZX:function bZX(d){this.a=d},
bZY:function bZY(d){this.a=d},
bZZ:function bZZ(d){this.a=d},
c_3:function c_3(d){this.a=d},
c_4:function c_4(d){this.a=d},
c__:function c__(d){this.a=d},
c_0:function c_0(){},
c_1:function c_1(){},
c_2:function c_2(d){this.a=d},
bZV:function bZV(){},
c0J:function c0J(d){this.a=d},
c0S:function c0S(d){this.a=d},
c0T:function c0T(){},
c0U:function c0U(){},
c08:function c08(){},
c0u:function c0u(){},
c0b:function c0b(){},
c0c:function c0c(d){this.a=d},
c0d:function c0d(){},
c0m:function c0m(d){this.a=d},
c09:function c09(d){this.a=d},
c0a:function c0a(d,e){this.a=d
this.b=e},
c0n:function c0n(d){this.a=d},
c0o:function c0o(){},
c0p:function c0p(d){this.a=d},
c0q:function c0q(){},
c0r:function c0r(){},
c0s:function c0s(d){this.a=d},
c0v:function c0v(){},
c0t:function c0t(d,e){this.a=d
this.b=e},
c0e:function c0e(){},
c0f:function c0f(d){this.a=d},
c0g:function c0g(d){this.a=d},
c0h:function c0h(){},
c0i:function c0i(){},
c0j:function c0j(d){this.a=d},
c0k:function c0k(d){this.a=d},
c0l:function c0l(d){this.a=d},
c0X:function c0X(d){this.a=d},
c0Y:function c0Y(d){this.a=d},
c0V:function c0V(d){this.a=d},
c0W:function c0W(){},
c0O:function c0O(){},
c0P:function c0P(){},
c0Q:function c0Q(){},
c0R:function c0R(){},
c0w:function c0w(d,e){this.a=d
this.b=e},
c0x:function c0x(d){this.a=d},
c0y:function c0y(){},
c0z:function c0z(d){this.a=d},
c0K:function c0K(){},
c0L:function c0L(d){this.a=d},
c0M:function c0M(){},
c0N:function c0N(){},
c0H:function c0H(){},
c0I:function c0I(){},
c0G:function c0G(d){this.a=d},
c0F:function c0F(d){this.a=d},
c0B:function c0B(d){this.a=d},
c0A:function c0A(){},
c0E:function c0E(d,e,f){this.a=d
this.b=e
this.c=f},
c0C:function c0C(d){this.a=d},
c0D:function c0D(){},
c9v:function c9v(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
cau:function cau(){},
cav:function cav(d){this.a=d},
c9x:function c9x(d){this.a=d},
c9y:function c9y(d){this.a=d},
c9z:function c9z(d){this.a=d},
c9K:function c9K(d){this.a=d},
c9V:function c9V(d){this.a=d},
ca5:function ca5(d){this.a=d},
cag:function cag(d){this.a=d},
cap:function cap(d){this.a=d},
caq:function caq(d){this.a=d},
car:function car(d){this.a=d},
cas:function cas(d){this.a=d},
c9A:function c9A(){},
c9B:function c9B(d){this.a=d},
c9C:function c9C(d){this.a=d},
c9D:function c9D(d){this.a=d},
c9E:function c9E(d){this.a=d},
c9F:function c9F(d){this.a=d},
c9G:function c9G(d){this.a=d},
c9H:function c9H(d){this.a=d},
c9I:function c9I(d){this.a=d},
c9J:function c9J(d){this.a=d},
c9L:function c9L(d){this.a=d},
c9M:function c9M(d){this.a=d},
c9N:function c9N(d){this.a=d},
c9O:function c9O(d){this.a=d},
c9P:function c9P(d){this.a=d},
c9Q:function c9Q(d,e){this.a=d
this.b=e},
c9R:function c9R(){},
c9S:function c9S(d){this.a=d},
c9T:function c9T(d){this.a=d},
c9U:function c9U(d){this.a=d},
c9W:function c9W(d){this.a=d},
c9X:function c9X(){},
c9Y:function c9Y(){},
c9Z:function c9Z(){},
ca_:function ca_(d){this.a=d},
ca0:function ca0(){},
ca1:function ca1(d){this.a=d},
ca2:function ca2(d){this.a=d},
ca3:function ca3(d){this.a=d},
ca4:function ca4(d){this.a=d},
ca6:function ca6(d){this.a=d},
ca7:function ca7(d){this.a=d},
ca8:function ca8(d){this.a=d},
ca9:function ca9(d){this.a=d},
caa:function caa(d){this.a=d},
cab:function cab(d){this.a=d},
c9w:function c9w(){},
cac:function cac(d){this.a=d},
cad:function cad(d){this.a=d},
cae:function cae(d){this.a=d},
caf:function caf(d){this.a=d},
cah:function cah(d){this.a=d},
cai:function cai(d){this.a=d},
caj:function caj(d){this.a=d},
cak:function cak(d){this.a=d},
cal:function cal(d){this.a=d},
cam:function cam(d){this.a=d},
can:function can(){},
cao:function cao(){},
cat:function cat(d){this.a=d},
P_:function P_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.h2=_.bx=""
_.fM=null
_.fj=!1
_.eV=d
_.e8=""
_.h1=!1
_.ib=null
_.cH=0
_.cF=_.ep=!1
_.bb=""
_.de=e
_.em=f
_.bP=""
_.e9=g
_.hC=_.ic=_.e0=""
_.jj=h
_.jE=null
_.nk=""
_.nl=i
_.iT=_.iS=_.pt=null
_.i3=j
_.oq=!1
_.jF=null
_.lY=""
_.or=k
_.os=l
_.kU=null
_.kr=!1
_.ly=""
_.mI=m
_.nm=!1
_.ee=""
_.ot=!1
_.j6=0
_.ou=!1
_.nn=""
_.no=-1
_.ov=n
_.mJ=""
_.ow=-1
_.ox=null
_.np=!1
_.jk=0
_.hD=""
_.dX=-1
_.bC=!1
_.lz=_.ie=_.dP=""
_.fN=!1
_.qP=_.bQ=""
_.BU=!1
_.BV=null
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
_.aE=""
_.bc=!1
_.ag=_.K=""
_.a9=0
_.al=""
_.ak=!1
_.aS=0
_.ao=_.aC=_.aA=null
_.aR=!1
_.aQ=null
_.cR=_.cG=_.bd=""
_.cA=!1
_.cT=_.aU=_.ba=_.cN=""
_.dl=!1
_.dJ=_.dK=_.eq=_.d8=_.aX=_.d4=""
_.R=!1
_.M=_.eJ=""
_.bw=_.Z=_.ac=!1
_.dd=_.cO=_.bA=""
_.ex=null
_.fE=""
_.fO=!1
_.eh=_.dm=""
_.er=null
_.eW=""
_.j7=!1
_.jV=""
_.d5=null
_.kV=""
_.ei=u
_.f4=v
_.jG=""},
aIF:function aIF(){},
aIQ:function aIQ(){},
aIR:function aIR(){},
aIS:function aIS(){},
aJC:function aJC(){},
aJD:function aJD(){},
aJE:function aJE(d){this.a=d},
aJe:function aJe(){},
aJf:function aJf(d){this.a=d},
aJh:function aJh(d){this.a=d},
aJi:function aJi(d){this.a=d},
aJg:function aJg(d){this.a=d},
aJj:function aJj(d){this.a=d},
aIT:function aIT(d){this.a=d},
aIU:function aIU(d){this.a=d},
aIV:function aIV(){},
aIW:function aIW(){},
aIX:function aIX(){},
aJl:function aJl(d,e){this.a=d
this.b=e},
aJy:function aJy(d,e){this.a=d
this.b=e},
aJm:function aJm(){},
aJn:function aJn(){},
aJz:function aJz(){},
aJA:function aJA(){},
aJB:function aJB(){},
aJq:function aJq(d){this.a=d},
aJr:function aJr(d){this.a=d},
aJs:function aJs(){},
aJt:function aJt(d){this.a=d},
aJu:function aJu(){},
aJk:function aJk(d){this.a=d},
aJv:function aJv(){},
aJw:function aJw(){},
aJx:function aJx(d){this.a=d},
aJo:function aJo(d){this.a=d},
aJp:function aJp(d){this.a=d},
aIG:function aIG(d){this.a=d},
aIH:function aIH(d){this.a=d},
aII:function aII(d){this.a=d},
aIJ:function aIJ(){},
aIK:function aIK(){},
aIL:function aIL(){},
aIM:function aIM(){},
aIN:function aIN(){},
aIO:function aIO(d){this.a=d},
aIP:function aIP(d){this.a=d},
aIE:function aIE(){},
aIZ:function aIZ(){},
aJ_:function aJ_(){},
aJ0:function aJ0(){},
aJ6:function aJ6(){},
aJ7:function aJ7(){},
aJ8:function aJ8(){},
aJ9:function aJ9(){},
aJa:function aJa(){},
aIY:function aIY(d){this.a=d},
aJb:function aJb(){},
aJc:function aJc(){},
aJd:function aJd(d){this.a=d},
aJ1:function aJ1(){},
aJ2:function aJ2(){},
aJ3:function aJ3(){},
aJ4:function aJ4(){},
aJ5:function aJ5(){},
cDi:function cDi(){},
oZ(d,e){return new A.bD(D.al,d,e,0,null,!1,!1,0,null,!1,null,!1)},
ei1(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.czG(j,d)
j.b=!1
v=new A.czF(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.am([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fu.ad(u)||D.zh.ad(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.am([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fu.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fu.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.am([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fu.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fu.h(0,d[j.a+1])
u.toString
return new B.am([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fu.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fu.h(0,d[p]))
p=n}if(o.length>=3)return new B.am([p-e,0,B.aq(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.am([t,u,null,!0]):new B.am([t,0,u,!1])}}j.a=m
return new B.am([m-e,0,v,l])},
cY(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=A.djf(B.C(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=B.C(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1,!1)
a2=B.C(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1,!1)
v=B.C(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1,!1)
a2=B.C(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1,!1)
v=a1.a=B.C(a2,w," ")
u=C.c.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dZR().aN(0,new A.cDm(a1))
t=B.d([],x.U)
for(a2=$.dUX().b5(0,a1.a),a2=new B.dC(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.U(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oZ("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oZ(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1,!1)
k=q.b.test(p)
if(k)j=B.C(p,",","")
else{q=B.b("[,:]",!0,!1,!1)
j=B.C(p,q,".")}i=B.cE(j)
if(m==="k")t.push(new A.bD(D.a1,o,"",C.h.a4(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bD(D.a1,o,"",C.h.a4(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.es(j,".",0)||k)t.push(new A.bD(D.a1,o,"",C.h.a4(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oZ(o,"long_number"))
else{h=B.aq(j,a0)
t.push(new A.bD(D.a1,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bD(D.bX,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.d(g.split("-"),w)
if(f.length>1&&C.b.aO(f,new A.cDn()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.oZ(d,d))}else t.push(A.oZ(o,g))}return new A.qc(A.eiV(A.ej0(t)))},
ej0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.d([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.al){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aC(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cAV(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1,!1)
if(s.b.test(t)){s=B.aC(e)
s=s==null?f:s.a===D.a1
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bD(D.a1,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.d([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.al))break
q.push(d[p].c);++p}o=A.ei1(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a3o()
if(!t.b.test(j)){t=$.cWA()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.d([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.aa(t," ")
e.push(l==null?new A.bD(D.a1,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bD(D.a1,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
eiV(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.d([],x.U),a0=new A.cAG(a2),a1=new A.cAP(a2)
for(w=B.A(a2),v=w.c,w=w.i("ck<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.al
q=!1
if(r){p=$.a3o()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aC(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bD(D.a1,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a3o()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aC(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.bD(D.a1,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a1){d.push(t)
continue}else{s=$.a3o()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cXb(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.es(t.b,"\xa3",0)){s=u+3
r=new B.ck(a2,s,e,w)
r.ef(a2,s,e,v)
r=r.B(0,new A.cAF())
s=r}if(s){u=n
continue}t=new A.bD(D.a1,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cWA()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bD(D.a1,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cWA()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.egy(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a1){o=B.b("^[a-z]",!0,!1,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a3o()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.eif(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.al){p=$.j4().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bD(D.a1,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
eif(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bX))break
if(d[v].a===D.a1)return!0;++v}return!1},
egy(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a1||u===D.bX)return!1
if(u===D.al){v=$.j4().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
tg:function tg(d,e){this.a=d
this.b=e},
bD:function bD(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aGb:function aGb(){},
aG9:function aG9(d){this.a=d},
aGa:function aGa(){},
czG:function czG(d,e){this.a=d
this.b=e},
czF:function czF(d,e,f){this.a=d
this.b=e
this.c=f},
cDm:function cDm(d){this.a=d},
cDn:function cDn(){},
cAV:function cAV(d){this.a=d},
cAG:function cAG(d){this.a=d},
cAP:function cAP(d){this.a=d},
cAF:function cAF(){},
p_:function p_(d,e,f){this.a=d
this.b=e
this.c=f},
cDk:function cDk(){},
cDl:function cDl(d){this.a=d},
cDj:function cDj(d){this.a=d},
cDc:function cDc(){},
eo1(d){return $.dje=d},
ekB(d){return d instanceof A.P_&&d.bx.length!==0}},D,E,F,G,I,H,K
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
A.E9.prototype={}
A.aHf.prototype={
gEJ(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.C(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
r=C.c.c_(C.c.U(B.C(r,q," ")),B.b("\\s+",!0,!1,!1))
w.m(0,s.a,new B.ar(r,A.djg(),B.A(r).i("ar<1,j>")).aa(0," "))}p.b!==$&&B.aA()
p.b=w
o=w}return o},
gux(){var w=this.a
return new B.o(w,new A.aHg(),B.A(w).i("o<1>"))},
nz(d){var w,v,u,t,s,r,q,p=this,o=A.xJ(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gEJ().h(0,t.a)===o)return t}if(n>=4)for(n=p.gux(),w=J.a0(n.a),n=new B.cn(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.d(p.gEJ().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.j4().j(0,o))return s}for(n=$.Au(),n=new B.cy(n,B.G(n).i("cy<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aHs(o))){t=p.vX(q.a)
if(t!=null)return t}}return null},
vX(d){var w,v,u,t,s,r=this,q=$.Au().h(0,d)
q.toString
for(w=r.gux(),v=J.a0(w.a),w=new B.cn(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gEJ().h(0,t.a)
s.toString
if(u.B(0,new A.aHt(s)))return t}for(w=r.gux(),v=J.a0(w.a),w=new B.cn(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aHu(" "+B.e(r.gEJ().h(0,t.a))+" ")))return t}for(w=r.gux(),v=J.a0(w.a),w=new B.cn(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
Hp(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cY3(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.C(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
l=C.c.U(B.C(l,k," "))
l=B.es(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a1x(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.gux(),a5=B.a3(new B.o(a4,new A.aHj(a1,a6),a4.$ti.i("o<v.E>")))
if(a5!=null)return new B.c(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.vX(s)
t=r!=null
if(t&&s==="pets"){q=$.cWD().h(0,s)
q.toString
p=new A.aHk(a6)
o=new B.o(q,p,B.A(q).i("o<1>"))
for(q=C.b.gH(q),p=new B.cn(q,p);p.k();){n=q.gu()
for(m=a1.gux(),l=J.a0(m.a),m=new B.cn(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.C(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1,!1)
j=C.c.U(B.C(j,i," "))
if(n.b.test(j))return new B.c(k,a2)}}q=$.cWD().h(0,s)
q.toString
if(C.b.B(q,new A.aHl(r))&&!o.ga3(0)){h=o.gH(0)
if(!h.k())B.a5(B.aW())
return new B.c(r,h.gu().a)}}if(t)return new B.c(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.cWD().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.gux(),p=J.a0(q.a),q=new B.cn(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.C(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1,!1)
k=C.c.U(B.C(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.c(l,a2)
if(f==null)f=new B.c(l,d)}}if(f!=null){a0=B.a3(new B.o(g,new A.aHm(a6),B.A(g).i("o<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.c(a4,w==null?$.Au().h(0,s).a:w)}}if(t===0||!F.a25.j(0,C.b.gE(a4)))for(a4=a1.gux(),w=J.a0(a4.a),a4=new B.cn(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1,!1)
q=v.b
q=B.C(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1,!1)
q=C.c.U(B.C(q,p," "))
if(t.b.test(q))return new B.c(v,a2)}return F.qL}}
A.aHv.prototype={
QC(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.a0(e),t=B.A(w),s=t.i("o<1>"),t=t.i("eo<1,j>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.B(d,new A.aHA(r)))continue
if(this.aE9(Math.abs(r.a)))continue
q=o.a===1?o.gX(0):B.a3(new B.eo(new B.o(w,new A.aHB(r),s),new A.aHC(),t))
if(q!=null){p=E.x2(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aE9(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.B(this.b,new A.aHx(d))){w=B.b("(?<!\\d)"+C.e.a5(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1,!1)
w=w.b.test(this.a)}return w}}
A.ark.prototype={
grg(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ah(B.J(w),B.U(w),B.aa(w),0,0,0,0)
u.e!==$&&B.aA()
u.e=v
t=v}return t},
gjB(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
b_M(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c7G(j),h=new A.c7E(j),g=new A.c7H(),f=new A.c7z(j,new A.c7A(j)),e=j.c,d=$.dLX().q(e)
if(d==null)d=$.dLU().q(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aC(w)
if(u==null)return v
t=B.d([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.x(v.a,e)
C.b.C(s,t)
e=B.x(w,e)
C.b.C(e,t)
return new B.I(s,e,v.c)}d=$.dLI().q(e)
r=B.aC(J.bM(j.b,new A.c7x()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjB(),w,B.H(x.a))}q=new A.c7C()
d=$.dLQ().q(e)
w=!1
if(d!=null){s=d.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){e=B.b("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1,!1)
w=d.b
s=w[1]
s.toString
s=e.q(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.c.U(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dLS().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dLL().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dLN().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zR(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).j_()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dLR().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dLK().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gja().vX("gifts")
e=v.b
w=J.ak(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1,!1).q(e)
if(d!=null){e=new A.c7D(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.ak(k)
if(e.gt(k)>1&&J.aD(m)>=e.gt(k)&&B.bj(k,0,x.N).aO(0,new A.c7y(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b8A(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b_M()
if(m!=null)return m
w=n.c
v=$.dLV().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zR(w,n.b,t,s).j_()
q=A.zR(w,r.a,"make it "+B.e(u[2]),s).j_()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bv(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dq(J.e05(s)))}p=$.dLO().q(w)
if(p==null)return null
w=new A.c8s(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zR(n.a,n.b,B.e(u[1])+C.h.ar(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).j_()},
b7K(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1,!1),q=B.x(s.gjB(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.A(m).i("o<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aC(new B.o(m,new A.c8h(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b8s(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dLW().q(n)
if(m==null)return null
w=m.b
v=C.c.P(n,0,w.index)
w=w[1]
w.toString
w=A.cY(w).a
u=B.a3(new B.o(w,new A.c8i(),B.A(w).i("o<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.ff(u,D.cn)
s=new A.c8m()
n=o.a
w=B.d([],x.R)
for(r=o.b,q=J.a0(r);q.k();)w.push(q.gu().aW())
q=o.d
p=A.zR(n,w,v,q).j_()
w=p.b
if(J.aD(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zR(n,r,v,q).j_()},
aQP(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dLT().q(j)
if(i==null||!C.c.j(C.c.P(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1,!1)))return null
w=C.c.A(C.c.A(C.c.F(C.c.a8(j,i.gbm()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1,!1),new A.c6m()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1,!1),new A.c6n())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1,!1).q(w)
j=B.d([C.c.P(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbm()
j.push(C.c.a8(w,u==null?0:u))
s=k.b
u=x.R
r=B.d([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.ark(o,s,j[m],n,B.d([],u),B.H(t)).j_()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dq(B.eg(r,t)))},
j_(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b8A(),j=k==null?l.b8s():k
if(j==null)j=l.aQP()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1,!1).q(w)
if(v!=null)if(!J.dm(l.b,new A.c8v())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.U(t)
s=B.b("[.,;!?\\s]+$",!0,!1,!1)
l.w=A.lk(B.C(t,s,""))
w=C.c.P(w,0,u.index)}r=A.cY(C.c.A(C.c.F(B.ap(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1,!1),new A.c8w(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1,!1),new A.c8x()))
if(A.eat(l,r))return new B.I(l.gjB(),l.f,l.r)
A.eaw(l,r)
l.aTc(r)
if(!l.aEv(r))l.a8X(r.a)
if(l.w!=null){u=l.f
q=B.aC(u)
if(q==null)q=B.aC(J.bM(l.b,new A.c8y()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.B(p,new A.c8z(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.PK()}if(n!==0){l.b7K()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.I(l.gjB(),p,o)},
aEv(d){var w,v,u,t,s,r,q,p,o,n,m=J.bM(this.b,new A.c5d()),l=B.x(m,m.$ti.i("v.E"))
m=d.a
w=B.A(m).i("o<1>")
v=B.x(new B.o(m,new A.c5e(),w),w.i("v.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1,!1)
w=d.gc3()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aW()
s.db=null
t.db=s
s=v[u]
r=B.d([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oZ(n,n))}s=Math.abs(this.ff(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aTc(d){var w,v,u,t,s,r,q,p=this
d.bX(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1,!1),new A.c6w())
d.bX(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1,!1),new A.c6x())
d.bX(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1,!1),new A.c6y())
d.bX(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1,!1),new A.c6A(d))
A.a2x(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a1){s=u[w+1]
if(s.a===D.al){t=$.j4().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.A(u)
r=s.c
s=s.i("ck<1>")
q=new B.ck(u,0,t,s)
q.ef(u,0,t,r)
q=B.x(q,v)
q.push(D.FU)
s=new B.ck(u,t,null,s)
s.ef(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bX(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.c6B())
if(A.df(d.a).length===0)d.bX(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1,!1),new A.c6C())
d.bX(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1,!1),new A.c6D(d))
p.aZE(d)
p.aUi(d)
p.a.Hy(d)
p.aUC(d)
p.aL5(d)},
aUC(d){var w,v,u,t=B.H(x.N)
for(w=J.a0(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.LT(v))}for(w=A.v1(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bX(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1,!1),new A.c73(this,t,d))},
aZE(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bX(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1,!1),new A.c7s(this))
d.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1,!1),new A.c7t())
d.bX(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1,!1),new A.c7u(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a1)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a1){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a1}}else s=!0}if(s){o=q.a===D.a1?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.al||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.al)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a1){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.j4().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a1||v.j(0,m))&&w[m].a!==D.bX
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a1||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.B(C.b.b3(w,r,Math.min(m,u+4)),new A.c7v())||C.b.B(A.df(C.b.b3(w,r,m)),new A.c7w())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.al){s=$.j4()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.ebQ(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.d([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aUi(d){var w,v,u=B.aC(J.bM(this.b,new A.c6P()))
if(u!=null&&u.at&&u.y!=null)d.bX(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1,!1),new A.c6Q())
if(!C.c.j(d.gc3(),"categor"))return
d.bX(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1,!1),new A.c6R())
w=new A.c6Y()
v=new A.c6N(d,new A.c6L(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),1)
d.bX(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),new A.c6S(w))
d.bX(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1,!1),new A.c6T())
d.bX(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1,!1),new A.c6U())},
aL5(d){d.bX(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1,!1),new A.c6e())
d.bX(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1,!1),new A.c6f())
d.bX(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1,!1),new A.c6g())
d.bX(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1,!1),new A.c6h())},
a8X(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aI([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.LT(t))}for(u=a9.$ti,t=u.i("ig<1>"),u=u.c,s=B.A(b0),r=s.c,s=s.i("ck<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fn)a8.D(0,q)
if(o===D.bX&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b3(b0,a8.e1(0,I.hx),q)
k=A.v1(l)
if(!(C.b.B(k,new A.c5v(a9))&&C.b.aO(l,new A.c5w())&&C.b.aO(k,new A.c5x(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.al)if(o===D.a1){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.ck(b0,q,a7,s)
n.ef(b0,q,a7,r)
n=n.fJ(0,9)
j=new B.ar(n,new A.c5I(),n.$ti.i("ar<aM.E,j>")).aa(0," ")+" "
n=$.dLP()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fn){h=!1
if(i===D.a1)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.ig(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f8(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.al){o=$.j4().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.hj(f)
a9=x.U
e=B.d([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b3(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fn?C.b.gE(a0).c:""
o=B.d([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fn)o.push(p)}a3=a6.aYb(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aO(a3,new A.c5J())&&!C.b.B(o,new A.c5K())){a4=a6.ab0(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zx(a6,n,o,a1,!0).j_()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.d([],a9)
continue}}if(A.df(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zx(a6,n,o,a1,a6.y).j_()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.o(o,v.gb7(w),B.G(o).i("o<1>")))
e=B.d([],a9)
a6.y=!0
continue}}if(A.v1(o).length!==0||C.b.B(o,new A.c5L())){n=B.A(a3).i("o<1>")
m=B.x(C.b.b3(e,0,e.length-a3.length),u)
C.b.C(m,B.J2(new B.o(a3,new A.c5M(),n),1,n.i("v.E")))
C.b.C(m,new B.o(a3,new A.c5N(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.ab0(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zx(a6,n,o,a1,a6.y).j_()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.o(o,v.gb7(w),B.G(o).i("o<1>")))
e=B.d([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.FU)
C.b.C(n,o)
e=n}C.b.C(t,a6.ab1(e,!0))
C.b.cL(t,new A.c5O())},
aYb(d){var w,v,u,t=C.b.hV(d,new A.c7e())
if(t<0){w=A.v1(d)
return!new B.o(w,new A.c7f(),B.A(w).i("o<1>")).gH(0).k()&&!C.b.B(d,new A.c7g())?D.cn:d}v=C.b.jY(d,new A.c7h(),t)
if(v<0)return D.cn
u=C.b.dF(d,v)
return A.v1(u).length===0?D.cn:u},
ab1(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.d([],x.R)
w=B.d([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.dR&&t.Q)w.push(t)}s=B.d([],x.R)
v=B.A(d).i("o<1>")
r=B.x(new B.o(d,new A.c5h(w),v),v.i("v.E"))
v=B.d([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a1)v.push(q)
if(v.length===0)for(v=C.b.gH(r),p=new B.cn(v,new A.c5i()),o=g.b,n=J.ak(o);p.k();){m=v.gu()
if(n.ga3(o)||e)w.push(m)}else{l=g.b1G(r,v)
g.x=null
p=B.A(r).i("mc<1>")
k=B.a3(new B.o(new B.mc(r,new A.c5j(),p),new A.c5l(),p.i("o<v.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aK3(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1,!1)
v=new A.qc(C.b.dF(r,C.b.gG(v))).gc3()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aW())
g.b2C(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.B(o.gja().a,new A.c5m(h)))continue
s.push(E.bbQ(A.d0n(h),p))}return s},
ab0(d){return this.ab1(d,!1)},
b2C(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qc(d).gc3()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1,!1)
if(!v.b.test(w))return
v=B.A(d).i("o<1>")
u=B.aC(new B.o(d,new A.c7U(),v))
t=B.aC(new B.o(d,new A.c7V(),v))
s=t==null?null:t.z
v=B.aC(new B.o(d,new A.c7W(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.VI(r,0)}if(q){l=u.w
m.d=l===0?o:B.ah(B.J(o),B.U(o),B.aa(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b1G(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.d([a1],x.g)
w=new A.c7L()
v=new A.c7I(new A.c7J(A.df(a1)))
u=a2.length
t=x.g
s=B.d([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b3(a1,a2[r]+1,a2[q]))
p=x.c
o=B.d([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.c(w.$2(C.b.b3(a1,0,a2[0]),C.b.b3(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.d([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.d([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dF(i,f),C.b.b3(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.c(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dF(C.b.gG(s),f),C.b.dF(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.c(e,o[f].b)}a0=d.b
t=B.d([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b3(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
UJ(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.Gw(A.df(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c5t(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
ff(d,e){return this.UJ(d,e,null)},
aK3(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qc(a9).gc3(),a7=B.b(" ?[.,]",!0,!1,!1),a8=B.C(a6,a7,"")
a7=B.A(a9)
w=a7.i("o<1>")
v=B.x(new B.o(a9,new A.c5X(),w),w.i("v.E"))
u=B.a3(new B.o(a9,new A.c5Y(),w))
a7=a7.i("eo<1,fc>")
t=new B.eo(new B.o(a9,new A.c5Z(),w),new A.c63(),a7)
s=B.a3(new B.o(t,new A.c64(),a7.i("o<v.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.o(a9,new A.c65(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.VI(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1,!1)
n=C.c.U(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b6e(a9,b0,a8)
if(m!=null){a7=new E.aO(a4.UJ(b0,D.cn,300),a5,"",q,a4.VH(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pl(v)
k=l.a
j=l.b
i=l.c
h=A.df(v)
g=A.Gw(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aRx(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.br){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.UJ(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gja().vX("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.o(o,new A.c66(d),B.A(o).i("o<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aO(o,a1,j,q,a4.VH(a9),a5,a5,a5,!1,!1,a4.aY9(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.B(a9,new A.c67()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1,!1)
a3=C.c.U(a8)
if(a1.b.test(a3)){o=B.b("\\d for ",!0,!1,!1)
a1=b1.r
o=o.b.test(a1)}}if(o)a2.b=b1.b
o=!1
if(w)if(n)if(j.length===0)if(r==null)if(!(b1.x!=null&&b1.w!=null))if(a7){a7=B.b("\\b(?:again|another)\\b",!0,!1,!1)
a7=a7.b.test(a6)}else a7=!0
else a7=o
else a7=o
else a7=o
else a7=o
else a7=o
if(a7){a2.b=b1.b
a2.c=b1.c}if(r!=null)a4.ZO(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
VI(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ah(B.J(w),B.U(w),B.aa(w)-e,12,0,0,0)}return w},
VH(d){var w=B.A(d)
w=new B.eo(new B.o(d,new A.c8_(),w.i("o<1>")),new A.c80(),w.i("eo<1,j>")).aa(0," ")
return B.C(w,"_"," ")},
ZO(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gja().nz(w)
if(v!=null)d.fB(v.a)
else{d.b=null
d.y=A.d0n(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aRx(d,e){var w,v,u,t=$.dZS()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dZP()
v=B.b("\\$?(\\d+)",!0,!1,!1)
v=B.C(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1,!1).q(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.M8(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1,!1)
return t.b.test(d)&&J.dq(this.b)&&this.f.length===0},
aY9(d,e,f){var w=B.aC(new B.o(d,new A.c7c(),B.A(d).i("o<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b6e(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.d([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga2D().a
v=a3.gbat()
r=v==null?d:v.a
v=new A.c8d(a6,w,new A.c8c(a6))
t=new A.c8f(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.A(a4).i("o<1>")
v=B.x(new B.o(a4,new A.c81(),v),v.i("v.E"))
o=A.Gw(A.df(v),a4)
n=!1
if(o!=null)if(!D.ePV.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dLM()
l=!0
if(!v.b.test(a6)){v=$.d6i()
if(!v.b.test(a6)){v=$.d6h()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.c(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.c(q,C.b.j8(w,new A.c82(q)).a)
if(a2.a!=null)return new B.c(C.b.j8(w,new A.c83(a2)).a,a2.a)
return new B.c(w[0].a,w[1].a)}k=$.dLY()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1,!1)
a3=!a3.b.test(a6)}if(a3)return new B.c(q,s)
if(v){a3=B.a3(new B.o(w,new A.c84(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.c(j,r)}if(n)return d
k=$.d6h().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.o(w,new A.c85(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.c(r,s)
if(i!=null)return new B.c(s,i)}h=$.d6i()
if(h.b.test(a6)&&w.length!==0){i=C.b.gE(w).a
if(i===s)a3=d
else a3=new B.c(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.c(g,a2.a)
a3=B.b("(?:^| )(?:to|into|onto|over to|towards) @",!0,!1,!1)
w=!0
if(!a3.b.test(a6)){if(l){a3=B.b("\\bin @",!0,!1,!1)
a3=!a3.b.test(a6)}else a3=!1
if(!a3)a3=l&&a2.a!==r
else a3=w}else a3=w
if(a3){a3=a2.a
if(a3===s){if(r!=null)a3=k.test(a6)
else a3=!1
a3=a3?r:""
a3=new B.c(a3,a2.a)}else a3=new B.c(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.c(q,g)
if(C.b.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.c(q,s)
return d}w=$.dLJ()
if(w.b.test(a6)&&A.v1(a4).length<3){i=a3.gT3()
if(i!=null&&i.a!==s)return new B.c(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.c(f,e)}return d}}
A.kB.prototype={}
A.zx.prototype={
gw_(){var w,v,u=this,t=u.f
if(t===$){w=J.bM(u.b,new A.bG9())
v=B.x(w,w.$ti.i("v.E"))
u.f!==$&&B.aA()
u.f=v
t=v}return t},
rU(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gw_()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.cf(t,new A.bFx())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.ql(e,1)
break A}if("third"===u){t=B.ql(e,2)
break A}if("fourth"===u){t=B.ql(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.b.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.b.gG(t)
break A}t=C.b.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bH(r," two")){s=s
s.toString
s=C.c.bH(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.d([t],x.R)
else{t=B.A(e).c
q=u==="first"?B.bd(e,0,B.d3(2,"count",x.S),t).dE(0):B.bd(e,e.length-2,f,t).dE(0)}return new B.c(q,C.c.U(C.c.dg(d,v.index,w.gbm()," ref")))}}v=$.ay6()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aC(new B.o(e,new A.bFy(B.aq(t,f)),B.A(e).i("o<1>")))
if(o!=null)return new B.c(B.d([o],x.R),C.c.U(C.c.dg(d,v.index,p.gbm()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1,!1)
if(v.b.test(d)){o=B.aC(new B.o(e,new A.bFz(),B.A(e).i("o<1>")))
if(o!=null)return new B.c(B.d([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.d([],x.A)
for(v=B.A(e).i("d5<1>"),e=new B.d5(e,v),e=new B.b0(e,e.gt(0),v.i("b0<aM.E>")),t=this.a.a.a,s=B.A(t).i("o<1>"),v=v.i("aM.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.LT(r)
k=B.x(l,B.G(l).c)
C.b.cf(k,new A.bFA())
j=B.a3(new B.o(t,new A.bFB(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f8(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aF(C.c.bs(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.bju(" ref ",3)
o=B.fG(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.cf(n,new A.bFC())
e=B.d([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1,!1)
return new B.c(e,C.c.U(B.C(m,v," ")))},
pc(d){var w,v,u,t
for(w=J.aX(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aW()
t.db=null
u.db=t}for(v=J.a0(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.qc(u).gc3():null}},
j_(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.B(b8,new A.bFO()))return b6
w=new A.qc(b8).gc3()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1,!1)
w=B.C(w,v,b7)
v=B.b("\\s+",!0,!1,!1)
u=C.c.F(C.c.F(C.c.U(B.C(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1,!1),"it was")
if(u.length===0)return b6
w=b5.gw_()
v=B.A(w).i("o<1>")
t=B.aC(new B.o(w,new A.bFP(),v))
if(t==null)t=B.aC(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1,!1)
if(s.b.test(u)){b8=J.bM(b5.b,new A.bFQ())
r=B.x(b8,b8.$ti.i("v.E"))
b8=r.length
if(b8===0)return C.c.ab(u,"undo")&&t!=null?b5.uy(B.d([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.ab2(p,w)}return new A.kB(B.eg(r,B.A(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j4().j(0,n)){s=$.ay6()
s=!s.b.test(u)&&b5.E7(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pc(B.d([t],x.R))
w=B.A(b8).i("o<1>")
k=B.x(new B.o(b8,new A.bG0(),w),w.i("v.E"))
b8=B.bd(k,k.length-l,b6,B.A(k).c)
j=new A.bD(D.dR,new B.ar(b8,new A.bG1(),b8.$ti.i("ar<aM.E,j>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d0n(j)
t.Q=!1}else b5.a.ZO(t,j)
return new A.kB(B.aI([t],x.a),C.j)}}i=b5.Zu(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pc(B.d([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kB(B.aI([t],x.a),C.j)}s=$.dFp()
g=s.q(u)
f=b5.rU(u)
e=B.aC(new B.o(w,new A.bG2(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.B(b8,new A.bG3())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.A(m).i("o<1>")
a0=B.x(new B.o(m,new A.bG4(e),d),d.i("v.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.pc(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kB(B.eg(a0,B.A(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rU(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.o(w,new A.bG5(a7),v),v.i("v.E"))
w=$.ay6()
if(w.b.test(u))return b5.uy(a0)
return b5.a8A(a0,C.c.U(C.c.F(C.c.P(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.o(w,new A.bG6(f),v),v.i("v.E"))
return b5.uy(b8)}v=$.ay6()
if(v.b.test(u)){a2=B.b("\\d",!0,!1,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uy(w)
if(d)return b5.uy(f.a)
return b5.E7(C.c.F(u,v,b7)).length===0?b5.uy(B.d([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1,!1)
if(v.b.test(u))return b5.uy(w)
if(g!=null&&m)return b5.a8A(w,C.c.U(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aC(v.b0(w,new A.bG7()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.ab2(b0,b8)
b8=B.aI([b0],x.a)
b8.C(0,b5.uy(a0).a)
return new A.kB(b8,C.j)}b1=C.c.ab(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.o(b8,new A.bFR(),B.A(b8).i("o<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1,!1)
b8=B.C(a9,b8,b7)
s=B.b("\\s+",!0,!1,!1)
b8=C.c.U(B.C(b8,s,b7))
b4=b5.aFH(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.E7(B.C(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.kB(B.H(x.a),C.j)}return b6}return b5.aFG(B.d([t],x.R),u,!1)},
ab2(d,e){d.a=e.a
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
uy(d){var w,v,u
this.pc(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kB(B.eg(d,B.A(d).c),C.j)},
E7(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1,!1)
if(s.b.test(t))r.push(A.oZ(t,t))}r=A.v1(r)
w=B.A(r).i("o<1>")
r=B.x(new B.o(r,new A.bFw(),w),w.i("v.E"))
return r},
UL(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.A(t).i("o<1>")
r=s.i("v.E")
q=B.x(new B.o(t,new A.bFa(),s),r)
p=B.aC(new B.o(t,new A.bFb(),s))
o=B.x(new B.o(t,new A.bFc(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.B(t,new A.bFm())?A.ekC(e4,e0.a.grg()):e1
l=B.aC(new B.o(t,new A.bFn(),s))
k=B.a3(new B.o(t,new A.bFo(),s))
s=m==null
r=s?e4:C.c.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1,!1),e2)
r=B.C(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1,!1)
i=B.C(r,j,e2)
h=C.b.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.b.B(e3,new A.bFp())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dNW.h(0,f)
if(r==null)r=B.aZ(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pc(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a4(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kB(B.eg(e3,B.A(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.E7(i).length===0){a1=C.b.gG(e3).aW()
a1.db=null
if(p!=null)a1.oV(p.w,e0.a.d)
return new A.kB(B.H(x.a),B.d([a1],x.R))}a2=e0.E7(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pc(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.ff(q[a6],e0.mq(t)))
t.a=t.a<0?-s:s}return new A.kB(B.eg(e3,B.A(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.ff(e,e0.mq(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1,!1)
j=j.b.test(e4)}if(j)return new A.kB(B.H(x.a),C.j)
j=B.b("\\d (?:more|extra|on top|higher)\\b|\\b(?:plus|add) (?:another |an extra )?\\$?\\d+|\\d tip\\b|tip (?:of|was) ",!0,!1,!1)
if(j.b.test(e4)){j=B.b("\\b(?:including|included|with) ",!0,!1,!1)
j=!j.b.test(e4)}else j=!1
if(j)a5=a7
else{j=B.b("\\d (?:less|lower|cheaper|off|discount|dollar coupon|(?:pound |euro )?(?:coupon|voucher|discount))\\b|\\b(?:minus|less|take off|knock off) \\$?\\d+",!0,!1,!1)
if(j.b.test(e4))a5=-a7
else a4=a7}if(e6&&a5===0)return e1
a8=!0
if(e0.d.length===0)if(!e0.e){if(!u)if(!e5)if(q.length!==2){j=!1
if(a5!==0)if(a2.length===0){j=B.b("more|tip|less|extra|off|top|minus|add|coupon|voucher|discount",!0,!1,!1)
j=j.b.test(e4)}if(!j){j=B.b("\\b(?:flat|even|make|exactly|should be)\\b",!0,!1,!1)
j=j.b.test(e4)}else j=a8}else j=a8
else j=a8
else j=a8
a8=j}if(!a8)return e1}j=e0.d
a9=j==="!!"
b0=!1
if(a9)if(a2.length===1)if(C.b.gX(a2).c.length>3)if(e4===C.b.gX(a2).c)if(q.length===0)if(A.df(a2).length===0)if(e0.a.a.gja().nz(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pc(B.d([h],x.R))
h.c=A.lk(C.b.gX(a2).b)
h.as=h.y=h.b=null
return new A.kB(B.aI([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.d([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.al)b1.push(b5)}b6=A.df(b1)
b1=e0.a.a
b4=b1.gja()
b7=B.A(a2).i("ar<1,j>")
b8=b4.nz(new B.ar(a2,new A.bFq(),b7).aa(0,e2))
b9=B.b("^ *(?:(?:put|move|file|log|book|goes|belongs|belong|count|should|be|go|change|set|is|was|are|were) +)*(?:in|into|under|to|as)\\b",!0,!1,!1)
c0=b9.b.test(i)
b9=B.b("^in .*\\b(?:we|i)\\b",!0,!1,!1)
if(b9.b.test(e4)&&!u)return e1
b9=!u
c1=!0
if(b9)if(!e5){if(!a9)c2=c0&&q.length===0
else c2=c1
c1=c2}if(!c1)return e1
if(a3&&b9&&!a9&&!e5)return e1
a9=!1
if(a3)if(j==="!")if(v){v=B.b("^(?:that|it)",!0,!1,!1)
v=!v.b.test(e4)}else v=a9
else v=a9
else v=a9
if(v)return e1
v=B.d([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.al){b0=$.cWr()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pl(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.B(b6,new A.bFr()))b2=b8
else if(b6.length!==0||b4.Hp(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pc(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.ar(a2,new A.bFs(),b7).aa(0,e2)
return new A.kB(B.eg(e3,B.A(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.A4(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pc(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.fc(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.R0(B.ah(2024,1,c7,0,0,0,0),d2.grg())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eA(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ah(B.J(d3),B.U(d3),B.aa(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.R0(d7,d2.grg())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.VI(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.ZO(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.df(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kB(B.eg(e3,B.A(e3).c),C.j)},
a8A(d,e,f,g){return this.UL(d,e,f,g,!1)},
aFH(d,e,f,g){return this.UL(d,e,f,!1,g)},
aFG(d,e,f){return this.UL(d,e,f,!1,!1)},
mq(d){var w,v,u,t=B.d([],x.U),s=d.z
if((s==null?null:s.a)!==C.br)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oZ(u,u))}return t},
Zu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.A(w).i("o<1>")
u=B.a3(new B.o(w,new A.bFK(),v))
if(u==null||new B.o(w,new A.bFL(),v).gt(0)>1)return j
v=B.d([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.al)v.push(r)}w=this.a
q=w.ff(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1,!1)
if(t.b.test(d)){e.go=q
return new A.kB(B.aI([e],x.a),C.j)}p=w.a.pl(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pc(B.d([e],m))
e.bt(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aO(l,t,n,e.d,w.VH(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kB(B.aI([e],x.a),B.d([k],m))}}
A.GC.prototype={
gja(){var w=this.ch
return w===$?this.ch=new A.aHf(this.a):w},
aY(d,e,f){return A.zR(this,d,e,f==null?new B.a_(Date.now(),0,!1):f).j_()},
FX(d,e){return this.aY(d,e,null)},
Cc(d,e){var w,v,u
if(d.length===0)return!1
w=B.d([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aW())
w=this.FX(w,e).c
return w.gaF(w)},
eY(d){var w=A.cY(d).a
if(C.b.B(w,new A.aIu())||new B.o(w,new A.aIv(),B.A(w).i("o<1>")).gt(0)>=9)return!1
return A.df(w).length!==0||this.k_(d).a!=null},
d_(d){return this.k_(d).a},
k_(d){var w=this.pl(A.cY(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.c(t,u.length===0?null:u.toLowerCase())},
vn(d,e){var w=this.gja().nz(d)
w=w==null?null:w.a
return w==null?this.k_(d+" "+e).a:w},
r5(d){var w,v=A.cY(d)
this.Hy(v)
w=v.a
w=B.a3(new B.o(w,new A.aIB(),B.A(w).i("o<1>")))
return w==null?null:w.z.a},
gYr(){var w,v=this,u=v.CW
if(u===$){w=new A.aIo(v).$0()
v.CW!==$&&B.aA()
v.CW=w
u=w}return u},
ga2D(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.A(u).i("o<1>")
v=B.a3(new B.o(u,new A.aIw(),w))
w=v==null?B.a3(new B.o(u,new A.aIx(),w)):v
u=w==null?C.b.gE(u):w}return u},
gbat(){var w=B.a3(J.bM(this.gYr(),new A.aIq()))
return w==null?null:w.b},
gT3(){var w=B.a3(J.bM(this.gYr(),new A.aIC()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.o(w,new A.aID(),B.A(w).i("o<1>")))}return w},
Hy(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a0(this.gYr());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f8(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1,!1)
r=u.b.test(t)||C.b.B(q,new A.aIz(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1,!1)
d.bX(r,new A.aIA(v,d))}},
pl(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.A(d),h=new B.eo(new B.o(d,new A.aIr(),i.i("o<1>")),new A.aIs(),i.i("eo<1,j>")).aa(0," "),g=A.Gw(A.df(d),d),f=A.v1(d),e=A.e36(f)
i=this.gja()
w=i.Hp(h)
if(w!=null)return new B.aF(w,g==null?e:A.cY8(g,w),j)
for(v=f.length,u=this.a,t=B.A(u).i("o<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a3(new B.o(u,new A.aIt(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aF(o,!r||f.length===1?"":A.cY8(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.es(m," ",0))n=B.es(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.es(m,i,0)}else i=!0
l=i?"":g.d
i=B.C(l,"_"," ")
return new B.aF(o,i.length===0?i:i[0].toUpperCase()+C.c.a8(i,1),j)}}if(s)return new B.aF(j,e,j)
k=i.a1x(g)
o=k.a
return new B.aF(o,A.cY8(g,o),k.b)}}
A.c9v.prototype={
dz(d,e){var w,v,u=this,t=$.dfG.h(0,d)
if(t==null){t=B.b(d,!1,!1,!1)
$.dfG.m(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.dg(u.b,w.b.index,w.gbm()," , ")
v=B.b("\\s+",!1,!1,!1)
u.b=B.C(t,v," ");++u.ch
return!0},
aJM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dz("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9x(e))
if(e.c==null)e.dz("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c9y(e))
e.dz("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c9z(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9K(e))
e.dz("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c9V(e))
e.dz("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.ca5(e))
e.dz("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.cag(e))
e.dz("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.cap(e))
e.dz("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.caq(e))
e.dz("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.car(e))
w=B.b("\\d.*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.cas(e))
e.dz("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c9A())
if(!e.dz("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c9B(e)))if(!e.dz("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c9C(e)))e.dz("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c9D(e))
e.dz("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9E(e))
e.dz("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c9F(e))
if(e.f==null)e.dz("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9G(e))
if(e.f!=null)if(!(e.dz("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c9H(e))||e.dz("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c9I(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9J(e))
w=B.b("^[^\\d]*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c9L(e))
e.dz("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c9M(e))
e.dz("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c9N(e))
e.dz("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c9O(e))
e.dz("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c9P(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1,!1).q(e.b)
if(u!=null){e.dz("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c9Q(e,u))
if(e.ax)e.dz("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c9R())}e.dz("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9S(e))
e.dz("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c9T(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c9U(e))
for(t=0;t<3;++t)if(!e.dz("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c9W(e)))break
e.dz("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c9X())
e.dz("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c9Y())
e.dz("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c9Z())
w=B.b(a0,!1,!1,!1)
v=e.b
if(w.b.test(v))if(e.dz("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.ca_(e)))e.dz(a0,new A.ca0())
e.dz("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ca1(e))
if(!e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ca2(e)))if(!e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.ca3(e)))if(!e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.ca4(e)))e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.ca6(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dz("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.ca7(e))
if(e.d==null)e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.ca8(e))
e.dz(a1,new A.ca9(e))
e.dz("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.caa(e))
e.dz("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.cab(e))
e.dz("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.cac(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dz(w[s],new A.cad(e)))break
e.dz("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.cae(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dz("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.caf(e))
if(e.Q){e.dz("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.cah(e))
if(!e.dz("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.cai(e)))if(!e.dz("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.caj(e)))if(!e.dz(a1,new A.cak(e)))if(!e.dz("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.cal(e)))e.dz("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.cam(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dM9()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dz("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.can())
w=B.b(a2,!1,!1,!1).b5(0,e.b)
r=B.x(w,B.G(w).i("v.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1,!1)
w=B.C(w,v," ")
v=$.dM2()
w=B.C(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1,!1)
w=B.C(w,v," ")
v=B.b("\\s+",!1,!1,!1)
q=C.c.U(B.C(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.df(A.cY(q).a)
if(p.length===0||new B.o(p,new A.cao(),B.A(p).i("o<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.d([],x.s)
for(v=[C.c.P(e.b,0,C.b.gX(r).b.index),C.c.a8(e.b,C.b.gX(r).gbm())],n=v.length,s=0;s<n;++s){m=B.a3(A.df(A.cY(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.cat(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1,!1)
n=C.b.gX(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gX(r).b[0]
v.toString
v=C.h.S(A.bx(C.c.F(v,B.b(a3,!1,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gX(r).b[0]
v.toString
v=A.bx(C.c.F(v,B.b(a3,!1,!1,!1),""))
k=v}else{v=C.b.gX(r).b[0]
v.toString
v=w.$1(A.bx(C.c.F(v,B.b(a3,!1,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1,!1).b5(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.b("^(?:pair )?boots$",!1,!1,!1),"pair of boots"):q
return f+" "+C.h.ar(h,2)}}
A.P_.prototype={
b0s(d,e,f,g){var w,v,u,t,s,r=null,q=B.aC(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dmw().q(f)
p=!0
if(w!=null)if(A.d9T(q.c)){p=w.b[2]
p.toString
p=A.d9T(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aY(e,v,g)
v=u.a
t=B.aC(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.LT(d,v,p,g)
p=B.bv(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b6t(d,e,f){var w,v,u,t,s,r,q=this
if(q.de.length===0){w=$.ld()
v=q.bb
w=w.b.test(v)||J.aD(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1,!1)
if(!w.b.test(f))return!1
u=A.cY(q.bb).a
t=A.cY(f).a
w=!0
if(C.b.B(A.df(u),new A.aJC()))if(C.b.B(A.df(t),new A.aJD())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.B(A.df(w),new A.aJE(u))}if(w)return!1
s=d.eY(q.bb)?d.d_(q.bb):null
r=J.uA(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eS(){var w=this,v=A.a7Z()
v.Ko(w)
v.e0=w.e0
v.jj=w.jj
v.jE=w.jE
v.nk=w.nk
v.nl=w.nl
v.pt=w.pt
return v},
Ko(d){var w,v,u,t,s=this
s.bx=d.bx
s.h2=d.h2
s.qP=d.qP
s.fM=d.fM
s.fj=d.fj
s.ep=d.ep
s.iS=d.iS
s.iT=d.iT
w=B.x(d.i3,x.S)
s.i3=w
s.oq=d.oq
s.jF=d.jF
s.lY=d.lY
s.or=d.or
s.os=d.os
s.kU=d.kU
s.kr=d.kr
s.ly=d.ly
s.mI=d.mI
s.nm=d.nm
s.ot=d.ot
s.j6=d.j6
s.fN=d.fN
s.ie=d.ie
s.lz=d.lz
s.dX=d.dX
s.bC=d.bC
s.dP=d.dP
s.ox=d.ox
s.np=d.np
s.hD=d.hD
s.ow=d.ow
s.mJ=d.mJ
s.ov=d.ov
s.nn=d.nn
s.no=d.no
s.ou=d.ou
s.bP=d.bP
w=B.d([],x.R)
for(v=d.e9,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aW())
s.e9=w
w=B.x(d.eV,x.N)
s.eV=w
s.e8=d.e8
s.h1=d.h1
s.ib=d.ib
s.cH=d.cH
s.cF=d.cF
s.BU=d.BU
s.BV=d.BV
s.bb=d.bb
s.de=d.de
s.em=d.em
s.hC=d.hC
s.ic=d.ic
s.jk=d.jk},
akE(d){var w,v,u,t=this
if(t.pt==null||t.nk.length===0||t.e0.length===0)return!1
w=t.nk+" "+t.e0
if(w.length+d.length>160)return!1
if(A.c04(w,d))return!0
v=$.ld()
u=t.nk
v=v.b
if(v.test(u)){u=t.e0
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d0g(w,d,t.nl.length===0)},
dG(d,e,f,g){var w,v,u,t,s=this.aUt(d,e,f,g),r=C.c.U(this.qP+" "+f),q=B.d([],x.R)
for(w=J.a0(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga3(q)}else q=!1
this.qP=q?r:""
return s},
HL(d,e,f){return this.dG(d,e,f,null)},
aUt(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.dmM().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.a0(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c5(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.e2W(a3)
a0=x.R
v=B.d([],a0)
for(u=J.aX(a2),t=u.gH(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.d([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.p)(q),++p){o=q[p]
n=E.x2(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.ed.ad(u)){u=C.bi.h(0,u)
u=C.bR.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bv(q,x.a))}if(e.h2.length!==0){v=$.axH()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.eaZ(e.h2,a3)
e.h2=""
if(l!=null){v=$.ld()
if(!v.b.test(l)){e.h2=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.eb_(a3,B.aC(a2))){e.h2=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.e2X(a3)
a0=B.d([],a0)
for(v=u.gH(a2);v.k();)a0.push(v.gu().aW())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dG2().q(j)
t=!1
if(u.gaF(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.Fj().ad(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaF(a2)){u=$.dG1()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aC(a2)
$.d09=A.df6(h)
$.df8=h!=null&&h.e&&h.a>0
g=A.eb0(j)
if(g!=null&&e.aW3(a1,a2,j,g,a4))j="make it "+g
f=e.aim(a1,a2,j,a4)
if(f==null)f=e.E8(a1,a2,j,a4)
if(!v)k.QC(a0,f.a)
A.e2V(a0,f)
return f},
aW3(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aC(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.oq){l=$.ld()
w=n.e0
if(!l.b.test(w)){l=n.e0
w=B.b("\\d",!1,!1,!1)
l=!(!w.b.test(l)&&A.dfa(l))}else l=!1}if(l)return!1
v=A.bx(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cd(e,0,new A.aJe(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eS()
w=B.d([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aW())
q=s.aim(d,w,f,h)
if(q==null)q=s.E8(d,w,f,h)
r=q.b
p=J.ak(r)
if(p.ga3(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gX(0)===C.b.gG(w)&&Math.abs(r.gX(0).a)===C.h.a4(v)&&r.gX(0).c!==m.c&&J.aD(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aO(0,new A.aJf(w))&&J.aD(q.a)===l.gt(e)+1},
aim(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.GC){w=J.ak(e)
if(!w.ga3(e))if(w.gG(e).e)if(!i.oq)if(i.i3.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.B($.d62(),new A.aJh(f))){w=$.d5Y()
if(!w.b.test(f)){w=$.d6_()
if(!w.b.test(f)){w=$.d65()
if(!w.b.test(f)){w=$.d63()
if(!w.b.test(f)){w=$.dmB()
if(!w.b.test(f)){w=$.d3j()
w=!w.b.test(f)}else w=!1
if(!w){w=$.ld()
v=i.e0
w=w.b
u=!1
if(!w.test(v)){v=$.dmt()
t=i.e0
if(!v.b.test(t)){v=$.dmu()
u=i.e0
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d0g(i.e0,f,i.jj.length===0))if(!i.akE(f)){if(!w.test(f)){w=$.cVF()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dmD()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.Ek(f),$.dmd(),""),$.dmg(),""),$.dmO(),""),$.cVE(),"bill "),$.dmk(),""),$.dmN()," "),$.dml(),""),$.dmi(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eS()
w=x.R
v=B.d([],w)
for(u=J.aX(e),t=u.gH(e);t.k();)v.push(t.gu().aW())
s=g.E8(d,v,f,a0)
r=u.aO(e,new A.aJi(s))
q=C.c.U(A.Ek(f))!==C.c.U(f)
p=J.aD(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a7Z()
n=o.E8(d,C.j,C.c.F(f,$.d3h(),""),a0).a
g=J.ak(n)
if(g.gt(n)!==1)return h
m=g.gX(n)
l=B.eg(B.d(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d3j()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.ld()
g=!g.b.test(f)||A.df(A.cY(f).a).length===0}if(g)return h
if(m.a>0){g=$.dmP()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d3o()
if(v.b.test(g)){g=$.cVE()
g=!g.b.test(f)}else g=!1
if(!g)if(A.df(A.cY(f).a).length===0){g=$.cVE()
if(!g.b.test(f)){g=$.dm4()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aJj(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.Ko(o)
i.e0=f
i.jE=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.d([m],w),F.aO)},
E8(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.e0
v=d.jE
u=v!=null
t=!1
if(u)if(A.d0g(w,a4,d.jj.length===0)){if(d.pt!=null){s=d.nk
s=s.length!==0&&A.c04(s+" "+w,a4)&&!A.c04(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.akE(a4)
else u=!1
if(u){r=d.jj
if(!t){w=d.nk+" "+w
u=d.pt
u.toString
r=d.nl
v=u}d.pt=null
u=x.R
s=B.d([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aW())
d.Ko(v)
d.jE=null
o=d.E8(a2,s,w+" "+A.dfm(a3,a1.a),a5)
s=B.d([],u)
for(q=J.a0(o.a),n=J.ak(a3);q.k();){m=q.gu()
l=B.a3(n.b0(a3,new A.aIT(m)))
s.push(l==null?m:l)}u=B.d([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aO)}d.pt=d.jE
d.nk=w
d.nl=d.jj
u=A.a7Z()
u.Ko(d)
d.jE=u
d.hC=w
d.e0=a4
u=x.R
s=B.d([],u)
for(q=J.aX(a3),n=q.gH(a3);n.k();)s.push(n.gu().aW())
d.jj=s
if(q.gaF(a3)){s=$.dL0()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.B($.d62(),new A.aIU(a1)))s=q.gaF(a3)&&A.ebf(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dmG()
if(s.b.test(w)){s=$.dmh()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.A(a1.a,$.d3p(),new A.aIV())
s=!1
if(q.gaF(a3)){n=$.d60()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dmq()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.A(C.c.A(C.c.F(C.c.F(C.c.F(a1.a,$.dL5(),""),$.dKR(),""),$.dLs(),"two times "),$.dLk(),new A.aIW()),$.dK_(),new A.aIX())
a1.a=a4
s=$.d63().q(a4)
j=s==null?a0:s.b[1]
s=B.aC(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bx(j)*200>i&&A.bx(j)*100<i)a1.a="make it "+j
a4=A.dfm(a3,A.Ek(a1.a))
a1.a=a4
h=C.c.F(a4,$.d6c(),"")
if(h.length===0&&q.gaF(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.ld()
if(s.b.test(h))a1.a=h
if(q.ga3(a3)){s=$.dG6().q(a1.a)
s=s==null?a0:s.b[1]
d.ic=s==null?d.ic:s}else{s=$.dGL()
n=a1.a
if(s.b.test(n))d.ic=""}s=a1.a
g=$.dI0().q(s)
k=B.aC(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.dfj(n)
s=s[2]
s.toString
s=C.h.a4((n-A.bx(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.jk
o=A.ebr(d,a2,a3,a1.a,a5)
if(o==null){u=B.d([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aW())
o=d.MW(a2,a3,d.bQ,a5)
A.ebs(d,a2,u,o,d.bQ)}if(d.jk===f)d.jk=0
if(d.ic.length!==0&&J.di(o.b)){u=B.a3(a2.aY(C.j,"lunch 1 on "+d.ic,a5).b)
e=u==null?a0:u.d
for(u=J.a0(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
MW(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.ak(b9),b6=b5.gt(b9),b7=b4.iS
b4.iS=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.iT
if(w!=null)w=w>=b6||C.b.B(b4.i3,new A.aJl(b6,b9))
else w=!1
if(w){b4.iT=null
b4.i3=B.d([],x.t)
b4.oq=!1}v=new A.aJy(b4,b9)
if(b6>1){w=$.dmx()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aY(b9,"put them together",c1)
b4.bb=""
return u}t=$.dme().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bt(b5-C.h.a4(b5/w))
b4.iS=b7
return v.$1(B.aI([s],x.a))}r=$.dm5().q(c0)
q=!1
if(r!=null){p=$.cVG()
o=b4.bP
if(!p.b.test(o)){p=r.b[2]
if(!C.c.ab(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.B(A.df(A.cY(q).a),new A.aJm())&&b5.B(b9,new A.aJn())}}}if(q){b5=r.b
n=b4.MW(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.iT!=null){m=b4.MW(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bv(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cVH()
if(w.b.test(c0)){s.bt(k)
s.go=0
return v.$1(B.aI([s],x.a))}i=$.d3n().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aJz()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bt(k)
s.go=0
p=h.gbm()
q=q[1]
q.toString
e=C.c.dg(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aY(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dq(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.iS=new B.aF(l,k,e)
return v.$1(B.aI([s],x.a))}}}}f=b4.iT
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.i3.length!==0){q=$.cVH()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nG(b4.i3))
s.bt(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aW()
t.e=!1
return v.$1(B.aI([s,t],x.a))}d=$.dmE().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.k_(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aW()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lk(b5)
if(w)s.fB(a1)
else s.b=null
return v.$1(B.aI([s],x.a))}a3=$.dmr().q(c0)
if(a3!=null){q=b4.i3
a4=B.a3(new B.ar(q,new A.aJq(b9),B.A(q).i("ar<1,aO>")).n_(0,new A.aJr(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aW()
a4.e=!1
return v.$1(B.aI([a4],x.a))}}q=$.d3l()
if(q.b.test(c0)&&b4.i3.length!==0){q=A.cY(c0).a
p=B.A(q).i("o<1>")
a5=B.x(new B.o(q,new A.aJs(),p),p.i("v.E"))
if(a5.length!==1)a6=0
else{q=b4.i3
if(C.b.gX(a5).f)p=C.b.gX(a5).d
else{p=C.b.gX(a5).e
p=(p==null?0:p)*100}a6=C.b.cd(q,p,new A.aJt(b9),x.S)}if(a6>0){s.db=null
s.db=s.aW()
s.bt(a6)
return v.$1(B.aI([s],x.a))}}q=$.cVG()
if(q.b.test(c0)){q=$.ld()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hV(b9,new A.aJu())
if(a7>=0){q=$.dmH()
q=q.b.test(c0)}else q=!1
if(q){b4.iT=a7
b4.i3=B.d([],x.t)
b4.oq=!0
return v.$1(B.H(x.a))}q=x.t
p=B.d([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aQ6(b8,b9,c0,c1)
a8=new A.aJk(u)
b5=B.d([],q)
o=u.a
a9=J.ak(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.d([],q)
for(b1=u.b,b2=J.ak(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.B(A.cY(c0).a,new A.aJv())
if(b4.oq&&w){b2=!1
if(b0.length===1)if(C.b.gX(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gX(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gX(b0))<a8.$1(f)&&!C.b.B(A.df(A.cY(c0).a),new A.aJw())}if(b2){a9.h(o,f).bt(a8.$1(f)-a8.$1(C.b.gX(b0)))
C.b.D(b4.i3,C.b.gX(b0))
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.oq=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gX(b5)
if(C.b.j(b4.i3,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bt(a6)
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d3l()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cd(b4.i3,a8.$1(l),new A.aJx(a8),x.S)
if(a6>0)a9.h(o,l).bt(a6)
return u}}w=$.cVG()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gX(b5)]-a8.$1(C.b.gX(b5))===C.b.cd(b0,0,new A.aJo(a8),x.S)){if(b4.iT!==C.b.gX(b5))b4.i3=B.d([],q)
b4.iT=C.b.gX(b5)
w=B.x(b4.i3,x.S)
C.b.C(w,b0)
b4.i3=w}else if(b5.length===0&&b0.length>1){b4.iT=C.b.gE(b0)
w=x.S
q=b4.i3=B.bd(b0,1,null,w).dE(0)
a6=B.bd(q,1,null,B.A(q).c).cd(0,a8.$1(C.b.gE(b0)),new A.aJp(a8),w)
w=$.dmv()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bt(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gX(b5)).e){q=$.dm6()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.iS=new B.aF(C.b.gX(b5),p[C.b.gX(b5)],c0)
return u},
aQ6(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d3i()
if(!a0.b.test(a3)){a0=!1
if(J.di(a2)){w=$.ld()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dm8()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.d([],a0)
for(v=J.aX(a2),u=v.gH(a2);u.k();)w.push(u.gu().aW())
if(d.bP.length!==0&&v.gaF(a2)&&d.em.length!==v.gt(a2)&&d.e9.length===v.gt(a2)&&B.bj(a2,0,x.a).aO(0,new A.aIG(d))){d.bb=d.bP
d.em=d.de=w}t=$.dmz().q(a3)
if(t!=null&&C.c.U(d.bP).toLowerCase()===t.b[2].toLowerCase()&&d.e9.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bj(a2,0,x.a),w=J.a0(a0.a),a0=a0.b,v=new B.bP(w,a0);v.k();){u=v.c
u=u>=0?new B.c(a0+u,w.gu()):B.a5(B.aW())
u.b.d=d.e9[u.a].d}d.bb=d.bP=""
a0=t.b
return d.LT(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dmC()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1,!1)
s=d.bP
u=u.b.test(s)}else u=!1
if(u){r=d.bP+" "+a3
w=B.d([],a0)
for(u=d.e9,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aW())
p=a1.aY(w,r,a4)
w=B.d([],a0)
for(u=J.a0(p.a);u.k();){s=u.gu()
o=B.a3(v.b0(a2,new A.aIH(s)))
w.push(o==null?s:o)}d.bP=r
d.bb=""
a0=B.d([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bP=a3
d.e9=w
m=d.bb.length!==0&&d.em.length===v.gt(a2)&&B.bj(a2,0,x.a).aO(0,new A.aII(d))
l=!0
if(!d.cF)if(!d.BU){if(d.BV==null){u=$.ld()
if(!(u.b.test(a3)&&v.B(a2,new A.aIJ())))if(d.fM==null)if(d.eV.length===0)if(d.e8.length===0)if(!d.h1)if(!d.ep)if(!d.fj){u=$.a2W()
s=d.bx
u=u.b.test(s)||C.c.ab(d.bx,"add ")||v.B(a2,new A.aIK())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.LT(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b6t(a1,p,a3))if(!(d.i3.length!==0&&J.dm(p.b,new A.aIL())))if(d.eV.length===0)if(d.e8.length===0)if(!d.h1)if(!v.B(a2,new A.aIM())){if(v.gaF(a2)){v=$.a2W()
v=v.b.test(a3)}else v=!1
if(!v){v=d.bb
if(v.length+a3.length<300){s=B.b("\\d\\W*$",!0,!1,!1)
if(s.b.test(v)){v=B.b("^\\W*\\d",!0,!1,!1)
v=v.b.test(a3)}else v=!1
if(!v){v=B.b("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1,!1)
v=!v.b.test(a3)}else v=u}else v=u}else v=u}else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
if(v){v=B.d([],a0)
for(u=d.de,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aW())
k=a1.aY(v,d.bb+" "+a3,a4)
j=A.e3c(d.bb,w)
i=A.d9S(w,p,a3,d.bb,j)
h=A.d9S(d.de,k,d.bb+" "+a3,"",!1)
v=p.b
u=J.ak(v)
if(u.ga3(v)){s=p.c
g=s.gaF(s)&&C.b.B(A.cY(a3).a,new A.aIN())}else g=!1
if(!j){f=!1
if(!g){s=$.dmn()
s=s.b.test(a3)}else s=!1
if(!s){s=$.ld()
if(!s.b.test(a3))if(u.ga3(v)){v=p.c
if(!v.ga3(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.axG()
v=!v.b.test(a3)&&!C.b.B(w,new A.aIO(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bx=""
d.bb=d.bb+" "+a3
v=B.d([],a0)
for(u=k.a,s=J.aX(u),o=s.gH(u);o.k();)v.push(o.gu().aW())
d.em=v
v=B.d([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.o(w,new A.aIP(o),s))
v.push(e==null?o:e)}a0=B.d([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaF(v)&&J.dq(p.b)}else v=!0
if(v){d.bb=w.length===0?a3:""
d.de=w}else if(d.bb.length===0||J.di(p.b)){d.bb=a3
d.de=w}else{w=p.c
v=!1
if(w.ga3(w))if(A.cD8(a3)||a3.split(" ").length<4){w=$.axH()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.bb=d.bb+" "+a3}a0=B.d([],a0)
for(w=J.a0(p.a);w.k();)a0.push(w.gu().aW())
d.em=a0
return p},
LT(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b0s(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.cH
v=$.dmF()
if(v.b.test(d4))v=2
else{v=$.dmc()
v=v.b.test(d4)?1:0}c9.cH=v
if(c9.eV.length!==0){u=A.cY(d4).a
v=x.s
t=B.d([],v)
for(s=$.dmJ().b5(0,d4),s=new B.dC(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.o(u,new A.aIZ(),B.A(u).i("o<1>")).gt(0)
o=t.length===c9.eV.length
if((s===1||o)&&C.b.aO(u,new A.aJ_())){n=o?t:B.d([d4],v)
m=B.d([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aY(l,C.b.dR(c9.eV,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.cH=0
return new B.I(l,m,B.H(x.a))}if(!A.e39(u))c9.eV=B.d([],v)}h=A.cY9(d2,d4)
if(h.length>1){c9.eV=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.e8
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1,!1)
if(v.b.test(o)){c9.e8=o
return new B.I(d3,C.j,B.H(x.a))}c9.e8=""
return d2.aY(d3,o,d5)}v=J.aX(d3)
if(v.B(d3,new A.aJ0())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.e8=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aC(v.b0(d3,new A.aJ6()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aO(A.df(A.cY(t).a),new A.aJ7())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aY(d3,t,d5)
v=v[2]
v.toString
e=d2.aY(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.h1){c9.h1=!1
return d2.aY(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aJ8())){t=$.dmo()
t=t.b.test(d4)}else t=!1
if(t){c9.h1=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aC(v.b0(d3,new A.aJ9()))
a0=c9.ib
if(a0!=null&&d!=null){t=$.dmp()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.ib=null
t=$.dma()
if(t.b.test(d4)){v=a0.a
i=d2.aY(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dmj().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.ib=new B.c(t,d.c)}a2=B.aC(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aJa()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1,!1).q(d4).b[0]
t.toString
a3=B.aq(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bt(f+a3)
return new B.I(d3,C.j,B.aI([a2],x.a))}}a4=c9.fM
a5=c9.fj
a6=c9.ep
c9.fM=null
c9.ep=c9.fj=!1
if(v.gaF(d3)){t=$.dmy()
t=t.b.test(d4)}else t=!1
if(t){t=B.d([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.aY(d3,d4,d5)
c9.fM=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.ld()
if(!s.b.test(d4)){t=$.dmf()
t=!t.b.test(d4)}}if(t){a7=new A.aIY(a4)
t=B.d([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aW())
s="delete "+d4
i=d2.aY(a7.$1(t),s,d5)
t=i.c
if(t.gaF(t)&&J.dq(i.b))return d2.aY(a7.$1(d3),s,d5)}if(a6){t=$.d3m()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaF(d3)){t=$.dmI()
t=t.b.test(d4)}else t=!1
c9.ep=t
if(a5||v.B(d3,new A.aJb())){t=$.pY()
t=t.b.test(d4)}else t=!1
if(t)return d2.aY(d3,"no, "+d4,d5)
a8=c9.BU
c9.BU=!1
a9=c9.BV
c9.BV=null
if(v.B(d3,new A.aJc())){t=$.dms()
if(t.b.test(d4)){c9.BU=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dm7()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dmA().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.BV=new B.c(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aC(v.b0(d3,new A.aJd(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.ld()
t=!t.b.test(d4)}if(t){if(A.P0(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.k_(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aW()
b3.c=A.lk(b6==null?b1:b6)
if(b5!=null)b3.fB(b5)
return new B.I(d3,C.j,B.aI([b3],x.a))}}}if(v.gaF(d3)){t=$.a2W()
t=t.b.test(d4)}else t=!1
if(t){c9.bx=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bx
c9.bx=""
t=b7.length!==0
if(t){s=$.axH()
s=s.b.test(d4)}else s=!1
if(s){c9.bx=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2W()
if(s.b.test(b7)){s=$.pY()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aY(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.cF
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1,!1)
c9.cF=s.b.test(d4)&&v.gaF(d3)
b9=A.cY(d4)
if(b8){s=$.pY()
s=s.b.test(d4)}else s=!1
if(s)return d2.aY(d3,"no, "+d4,d5)
if(b8&&!C.b.B(b9.a,new A.aJ1())&&d2.eY(d4)){c9.fj=!0
return d2.aY(d3,"no, "+d4,d5)}c0=$.dmb().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aY(d3,t,d5)
v=v[2]
v.toString
c9.bx=v
return i}s=$.d3k()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aY(d3,b7+" "+d4,d5)
c1=B.aC(d3)
for(v=J.a0(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dG(c2)===B.dG(new B.a_(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a_(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aJ2())){t=$.pY()
s=!0
if(!t.b.test(d4)){t=$.dmK()
if(!t.b.test(d4))t=C.b.B(b9.a,new A.aJ3())&&C.b.aO(b9.a,new A.aJ4())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aY(d3,b7+" "+d4,d5)
if(v.gaF(d3)){q=$.dmm().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aY(d3,"no, "+C.c.U(v),d5)}}c5=B.aC(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pY()
if(r.b.test(d4)){s=E.p6(d2.aY(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pY()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.p6(d2.aY(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aY(d3,"no, "+d4,d5)}c7=$.dmQ().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.LT(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aY(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e3b(d2,d4,d5)
i=d2.aY(d3,d4,d5)
if(c8!=null){c9.bx=". "+c8
return i}if(b8){t=i.c
t=t.gaF(t)&&!C.b.B(b9.a,new A.aJ5())}else t=!1
if(t)c9.fj=!0
t=!1
if(v.gaF(d3))if(J.dq(i.b)){s=i.c
if(s.ga3(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1,!1)
t=t.b.test(d4)}}if(t)c9.bx="add a tip of"
else{if(J.dq(i.b)){t=i.c
t=t.ga3(t)&&d2.eY(d4)}else t=!1
if(t)c9.bx=v.ga3(d3)?d4:". "+d4}return i}}
A.tg.prototype={
a0(){return"K."+this.b}}
A.bD.prototype={
glM(){var w,v=this,u=v.a
A:{if(D.al===u||D.bX===u||D.fn===u){w=v.c
break A}if(D.a1===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dQ===u){w="^"
break A}if(D.iR===u){w="%"
break A}if(D.yb===u){w="@"
break A}if(D.dR===u){w="*"
break A}w=null}return w}}
A.qc.prototype={
gc3(){var w=this.a
return new B.ar(w,new A.aGb(),B.A(w).i("ar<1,j>")).aa(0," ")},
bX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.d([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glM()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.t5(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.du(s,new A.aG9(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b3(r,j,i))
if(h==null)continue
r=B.x(C.b.b3(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dF(g.a,i))
g.a=r
t=j<s.length?s[j]+J.ru(h,0,new A.aGa(),u):l}}}
A.p_.prototype={}
var z=a.updateTypes(["r(bD)","z<bD>(cH,z<bD>)","z<bD>?(cH,z<bD>)","r(qe)","j(bD)","r(E9)","j(e_)","z<bD>(k,z<bD>)","r(z<bD>)","z<bD>?(k,k,z<bD>[k?])","z<bD>(eb,k,z<bD>{start:a_?})","z<bD>?(j,z<bD>[k])","k(bD,bD)","z<bD>?(bD,a_)","p_?()","bD?(cH,z<bD>,j?{own!r})","t(z<bD>,z<bD>)","t(z<bD>)","t(z<bD>,k,k)","fc(bD)","z<bD>?(r(aO))","bD(bD,k)","k(bD)","j?(j)","er(er,qe)","t(bD)","k(k,bD)","bD(k)","bL<j,p_>()","p_()","j(j)","r(j)"])
A.cCG.prototype={
$1(d){var w=this.a
return C.e.a5(B.en(B.J(w),B.U(w),B.aa(w),0,0,0,0,0).dq(B.en(B.J(d),B.U(d),B.aa(d),0,0,0,0,0)).a,864e8)},
$S:89}
A.cD6.prototype={
$2(d,e){return B.d([new A.bD(D.dQ,new B.ar(e,new A.cD7(),B.A(e).i("ar<1,j>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cD7.prototype={
$1(d){return d.b},
$S:z+4}
A.cCH.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cCI.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cCJ.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cCU.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aZ(t,null)
w=t==null?D.WI.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ab(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rh(B.J(u),B.U(u)-w,B.aa(u))),e)}u=u
u.toString
u=C.c.ab(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cCX.prototype={
$2(d,e){var w,v,u=d.b,t=D.kB.h(0,u[2])
t.toString
w=C.e.S(B.dG(this.a)-t,7)
u=u[1]
u.toString
v=B.aq(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cCY.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.A4(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rh(B.J(v),B.U(v)-1,w)),e)}return v},
$S:z+2}
A.cCZ.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kB.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dG(this.b)-w+7,e)},
$S:z+1}
A.cD_.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cD0.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cD1.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cD2.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kB.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dG(this.b)-w-7,e)},
$S:z+1}
A.cCK.prototype={
$2(d,e){var w,v=D.kB.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dG(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cCL.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cCM.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cCN.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cD5.prototype={
$1(d){var w=this.a,v=C.b.bs(w.a,C.b.gE(d))
return v<1||!D.eSI.j(0,w.a[v-1].c)},
$S:z+8}
A.cCO.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rh(B.J(w),B.U(w)-1,B.aa(w))),e)}else w=null
return w},
$S:z+2}
A.cCP.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.h9.h(0,q[2])
p.toString
w=r.a
v=p>B.U(w)?1:0
u=B.J(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ah(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ah(u,p+1,0,0,0,0,0)
break A}q=B.ah(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cCQ.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aZ(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ab(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cCR.prototype={
$2(d,e){var w,v=D.kB.h(0,d.b[1])
v.toString
w=C.e.S(B.dG(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cD3.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cD4(w)
u=g==null
t=A.rh(u?B.J(r.b):g,e,d)
if(u){u=r.b
s=A.rh(B.J(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rh(B.J(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cD4.prototype={
$1(d){return J.a3s(this.a.$1(d))},
$S:89}
A.cCS.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.A4(u)
if(w==null)v=null
else{u=D.h9.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cCT.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.A4(u)
if(w==null)v=null
else{u=D.h9.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cCV.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aq(v,null)
w=D.h9.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cCW.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.A4(u)
if(w==null)return null
u=this.a
v=A.rh(B.J(u),B.U(u),w)
if(v.dZ(u))v=A.rh(B.J(u),B.U(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cxz.prototype={
$4$start(d,e,f,g){var w=new B.ar(f,new A.cxE(),B.A(f).i("ar<1,j>")).aa(0," "),v=g==null,u=v?this.a:g
return B.d([new A.bD(D.iR,w,"",0,null,!1,!1,0,new B.fc(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cxE.prototype={
$1(d){return d.b},
$S:z+4}
A.cxJ.prototype={
$1(d){var w=this.a,v=D.kB.h(0,C.c.F(d,B.b("s$",!0,!1,!1),""))
v.toString
return w.fe(B.cx(C.e.S(v-B.dG(w),7),0,0,0,0,0).a)},
$S:142}
A.cxP.prototype={
$2(d,e){var w=this.a,v=A.rh(B.J(w),d,e)
return v.dD(w)?A.rh(B.J(w)+1,d,e):v},
$S:487}
A.cvV.prototype={
$2(d,e){return B.d([new A.bD(D.iR,new B.ar(e,new A.cvI(),B.A(e).i("ar<1,j>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cvI.prototype={
$1(d){return d.b},
$S:z+4}
A.cxq.prototype={
$3(d,e,f){var w=A.A4(d)
return w==null?null:this.a.$4$start(C.az,f,e,A.d1X(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cvW.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cvX.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cw7.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cwi.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cwt.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.aq(w,null))},
$S:z+2}
A.cwE.prototype={
$2(d,e){var w=d.b,v=D.h9.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.A4(w)
if(w==null)w=1}return this.a.$4$start(C.br,1,e,this.b.$2(v,w))},
$S:z+1}
A.cwP.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.h9.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.A4(v)
if(v==null)v=1
return this.a.$4$start(C.br,1,e,this.b.$2(u,v))},
$S:z+1}
A.cx_.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aZ(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aN,w,e,this.b.$1(u))},
$S:z+1}
A.cxa.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aN,1,e,this.b.$1(w))},
$S:z+1}
A.cxI.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e_
break
case"w":w=C.aN
break
case"m":w=C.az
break
default:w=C.br
break}return w},
$S:1291}
A.cxk.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aZ(w,null)
if(w==null){v=D.WI.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cvY.prototype={
$2(d,e){this.a.bX(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1,!1),new A.cvH(this.c,e))},
$S:141}
A.cvH.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cvZ.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.A4(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.d([new A.bD(D.iR,C.b.gE(e).b,"",0,u,!1,!1,0,new B.fc(v.a,v.b,A.d1X(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cw_.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.d([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.d([C.b.gE(e)],t)
C.b.cf(s,new A.cvG())
return B.d([C.b.gE(s)],t)},
$S:z+1}
A.cvG.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cxl.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.d([new A.bD(D.iR,d.b,"",0,null,!1,!1,0,new B.fc(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cw0.prototype={
$2(d,e){var w,v=d.b,u=D.h9.h(0,v[1])
u.toString
v=v[2]
w=B.aZ(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.U(v)?B.J(v)+1:B.J(v)}return this.b.$2(C.b.gE(e),B.ah(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cw1.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ah(B.aq(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cw2.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.aq(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fe(B.cx(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ah(B.J(v)+w,B.U(v),B.aa(v)-1,0,0,0,0)
break
default:u=B.ah(B.J(v),B.U(v)+w,B.aa(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cD9.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.cDa.prototype={
$1(d){return d.c},
$S:z+4}
A.cDb.prototype={
$1(d){return d.b},
$S:z+4}
A.cqN.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dSo(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dhX(q,u))return r.b}return null},
$S:z+14}
A.aHg.prototype={
$1(d){return!d.r},
$S:6}
A.aHs.prototype={
$1(d){return A.xJ(d)===this.a},
$S:3}
A.aHt.prototype={
$1(d){return A.xJ(d)===this.a},
$S:3}
A.aHu.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xJ(d)+" ")},
$S:3}
A.aHj.prototype={
$1(d){return this.a.gEJ().h(0,d.a)===A.xJ(this.b.c)},
$S:6}
A.aHk.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aHl.prototype={
$1(d){var w=A.cY3(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aHm.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aHn.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aHo.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHq.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aHr.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aHp.prototype={
$1(d){return d.a===D.al&&$.dZO().j(0,d.c)},
$S:z+0}
A.aHh.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aHi.prototype={
$1(d){var w=d.c
return!D.eSv.j(0,w)&&!D.eRg.j(0,w)},
$S:z+3}
A.cDd.prototype={
$1(d){var w,v=B.d([],x.t)
for(w=1;w<=d.ga5a();++w)v.push(w)
return new B.i6(d.a5b(v),x.X).h4(0)},
$S:0}
A.cDe.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cDf.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cDg.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cDh.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aHw.prototype={
$2(d,e){return e.length-d.length},
$S:60}
A.aHD.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.axE().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.F7(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d9O(d.h(0,3))
u=d.h(0,5)==null?0:A.d9O(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qi.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bW(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aHE.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aHK.prototype={
$3(d,e,f){var w,v,u=$.axF().h(0,f.toLowerCase())
u.toString
w=A.d9M(e)
this.a.push(new B.c(w,u))
v=$.dm_()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d9N(w,u)
return u},
$S:1293}
A.aHF.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aHG.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aHH.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cY5(t)
s.toString
if(!E.F7(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ab(t,"pound")){w=$.dm0()
v=C.c.a8(this.a.a,d.gbm())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d9M(w)
v=d.h(0,3)
v=B.aZ(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.c(u,s))
if($.axE().ad(t)||d.h(0,3)!=null)s=A.d9N(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aHI.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.c(B.aq(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aHJ.prototype={
$1(d){var w=E.x2(d.b),v=$.nT
if(v.length===0)v=$.hi
return w.a===v},
$S:116}
A.aHA.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aHB.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:116}
A.aHC.prototype={
$1(d){return d.b},
$S:1294}
A.aHx.prototype={
$1(d){return d.a===this.a},
$S:116}
A.aHy.prototype={
$1(d){return d.ch==null},
$S:2}
A.aHz.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c7G.prototype={
$1(d){var w=this.a
return A.zR(w.a,w.b,d,w.d).j_()},
$S:1295}
A.c7E.prototype={
$1(d){return this.a.ff(C.b.j8(A.cY(d).a,new A.c7F()),D.cn)},
$S:68}
A.c7F.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c7H.prototype={
$1(d){return C.h.ar(d/100,2)},
$S:41}
A.c7A.prototype={
$1(d){var w,v=A.cY(d)
A.a2x(v,this.a.d,!1)
w=v.a
w=B.a3(new B.o(w,new A.c7B(),B.A(w).i("o<1>")))
return w==null?null:w.w},
$S:208}
A.c7B.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.c7z.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.grg()
u=d.d
t=C.e.a5(v.dq(B.ah(B.J(u),B.U(u),B.aa(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aW()
v.db=null
v.oV(s,w.d)
f.push(v)},
$S:1296}
A.c7x.prototype={
$1(d){return d.e},
$S:2}
A.c7C.prototype={
$1(d){return A.df(A.cY(d).a).length!==0},
$S:3}
A.c7D.prototype={
$1(d){var w,v=B.d([],x.s)
for(w=this.a,w=J.a0(A.zR(w.a,B.d([],x.R),d,w.d).j_().b);w.k();)v.push(w.gu().c)
return v},
$S:287}
A.c7y.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:116}
A.c8s.prototype={
$1(d){return this.a.ff(C.b.j8(A.cY(d).a,new A.c8t()),D.cn)},
$S:68}
A.c8t.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c8h.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c8i.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c8m.prototype={
$1(d){return J.bM(d,new A.c8o()).cd(0,0,new A.c8p(),x.S)},
$S:114}
A.c8o.prototype={
$1(d){return d.e},
$S:2}
A.c8p.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c6m.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c6n.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c8v.prototype={
$1(d){return d.e},
$S:2}
A.c8w.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c8x.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c8y.prototype={
$1(d){return d.e},
$S:2}
A.c8z.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c5d.prototype={
$1(d){return d.e},
$S:2}
A.c5e.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c6w.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c6x.prototype={
$2(d,e){return B.d([C.b.kX(e,new A.c6u())],x.U)},
$S:z+1}
A.c6u.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c6y.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c6A.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1,!1),v=C.c.U(C.c.P(this.a.gc3(),0,d.b.index))
return w.b.test(v)?null:B.d([],x.U)},
$S:z+2}
A.c6B.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c6C.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.aq(w,null)>12}else w=!0
return w?null:B.d([],x.U)},
$S:z+2}
A.c6D.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.o(r,new A.c6p(),B.A(r).i("o<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a1)return t
r=s.a
if(!B.bd(r,C.b.bs(r,C.b.gG(e))+1,t,B.A(r).c).B(0,new A.c6q())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.bd(r,C.b.bs(r,C.b.gG(e))+1,t,B.A(r).c).a6v(0,new A.c6r())
w=B.x(r,r.$ti.i("v.E"))
if(C.b.B(w,new A.c6s())||A.df(w).length!==0)return t
v=C.b.bs(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a1||s===D.bX||u.c==="and"}else s=!1
if(s)return t}s=new B.ar(e,new A.c6t(),B.A(e).i("ar<1,j>")).aa(0," ")
if(A.M8(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.d([A.oZ(s,r)],x.U)},
$S:z+2}
A.c6p.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c6q.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c6r.prototype={
$1(d){return d.a!==D.a1},
$S:z+0}
A.c6s.prototype={
$1(d){return d.a===D.bX||d.c==="and"},
$S:z+0}
A.c6t.prototype={
$1(d){return d.b},
$S:z+4}
A.c73.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j4().j(0,t)||!this.b.j(0,t))return null
if(!(J.dm(this.a.b,new A.c71(t))||A.M8(t)!=null))return null
t=this.c
w=C.c.U(C.c.a8(t.gc3(),d.gbm()))
v=C.c.U(C.c.P(t.gc3(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.d([],x.U)
if(!u)t.push(D.ant)
return t},
$S:z+2}
A.c71.prototype={
$1(d){return d.e&&A.LT(d).j(0,this.a)},
$S:2}
A.c7s.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.aq(p,q)
v=C.b.kX(e,new A.c7q())
if(w<2||w>30)return q
p=B.A(e).i("o<1>")
p=B.x(new B.o(e,new A.c7r(),p),p.i("v.E"))
p=B.d([new A.bD(D.a1,v.b,"",this.a.ff(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.al){r=B.b("^(?:at|for|each|apiece)$",!0,!1,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c7q.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c7r.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c7t.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.c7u.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.aq(t,u)
v=C.b.kX(e,new A.c7p())
return B.d([new A.bD(D.a1,v.b,"",this.a.ff(v,D.cn)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c7p.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c7v.prototype={
$1(d){var w,v
if(d.a===D.al){w=d.c
v=$.j4().j(0,w)
w=!v&&C.c.bH(w,"s")}else w=!1
return w},
$S:z+0}
A.c7w.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c6P.prototype={
$1(d){return d.e},
$S:2}
A.c6Q.prototype={
$2(d,e){var w=null,v=d.b,u=B.bd(e,e.length-v[1].split(" ").length,w,B.A(e).c),t=new B.ar(u,new A.c6I(),u.$ti.i("ar<aM.E,j>")).aa(0," ")
if($.j4().j(0,v[1])||C.b.B(e,new A.c6J()))v=w
else{v=v[1]
v.toString
v=B.d([new A.bD(D.dR,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c6I.prototype={
$1(d){return d.b},
$S:z+4}
A.c6J.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.c6R.prototype={
$2(d,e){return B.d([D.anq],x.U)},
$S:z+1}
A.c6Y.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.U(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1,!1)
if(s.b.test(t))return u
w=new B.ar(e,new A.c7_(),B.A(e).i("ar<1,j>")).aa(0," ")
s=t.length
if(s!==0){v=C.c.nx(w.toLowerCase(),t)
if(v>=0)t=C.c.P(w,v,v+s)}return new A.bD(D.dR,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c7_.prototype={
$1(d){return d.b},
$S:z+4}
A.c6L.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.oQ(C.c.P(e,0,t.index)),r=C.c.a8(e,d.gbm()),q=B.b("\\d",!0,!1,!1),p=q.b.test(s)
q=B.b("\\b(?:and|also|then|\\.|please)$",!0,!1,!1)
if(!q.b.test(s)){q=B.b("^(?:and|also|then|i|can|could|please|create|make|add)\\b",!0,!1,!1)
w=t[0]
w.toString
v=q.b.test(w)}else v=!0
q=!1
if(p)if(v){w=B.b("\\d",!0,!1,!1)
if(!w.b.test(r)){w=B.b("^ (?:for (?:it|that|this|them)|and put)",!0,!1,!1)
if(!w.b.test(r)){w=B.b(" for (?:it|that|this|them)\\b",!0,!1,!1)
u=t[0]
u.toString
if(!w.b.test(u)){q=B.b("^(?:in|into|under|to|with|as)\\b",!0,!1,!1)
t=t[0]
t.toString
t=!q.b.test(t)}else t=q}else t=q}else t=q}else t=q
else t=q
return t},
$S:490}
A.c6N.prototype={
$2(d,e){var w=this.a
return w.bX(d,new A.c6O(w,e,this.b,this.c))},
$S:1298}
A.c6O.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc3(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.d(C.c.U(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbm()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.oQ(q)
p.toString
if(C.c.bH(q,C.c.U(p)))if(A.M8(n[1])!=null){q=B.b("\\d",!0,!1,!1)
u=C.c.P(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1,!1)
w=C.c.a8(r,d.gbm())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.d([new A.bD(D.dR,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.d([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c6S.prototype={
$2(d,e){var w=B.d([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c6T.prototype={
$2(d,e){return B.d([new A.bD(D.dR,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c6U.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c6e.prototype={
$2(d,e){return C.b.b3(e,0,e.length-1)},
$S:z+1}
A.c6f.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.A(e).c
v=B.bd(e,0,B.d3(t,"count",x.S),w)
v=B.d([new A.bD(D.fn,new B.ar(v,new A.c6d(),v.$ti.i("ar<aM.E,j>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.bd(e,t,u,w))
return v},
$S:z+2}
A.c6d.prototype={
$1(d){return d.b},
$S:z+4}
A.c6g.prototype={
$2(d,e){return B.d([new A.bD(D.fn,new B.ar(e,new A.c6c(),B.A(e).i("ar<1,j>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c6c.prototype={
$1(d){return d.b},
$S:z+4}
A.c6h.prototype={
$2(d,e){return B.d([new A.bD(D.fn,"",C.b.B(e,new A.c6b())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c6b.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c5v.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c5w.prototype={
$1(d){var w=d.a
return w===D.al||w===D.fn},
$S:z+0}
A.c5x.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c5I.prototype={
$1(d){return d.glM()},
$S:z+4}
A.c5J.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dR)if(w!==D.bX)w=w===D.al&&$.j4().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c5K.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c5L.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c5N.prototype={
$1(d){var w=d.a
if(w!==D.dQ)w=w===D.yb&&!C.b.B(this.a,new A.c5u())
else w=!0
return w},
$S:z+0}
A.c5u.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c5M.prototype={
$1(d){return d.a===D.bX},
$S:z+0}
A.c5O.prototype={
$1(d){return!d.e},
$S:2}
A.c7e.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c7f.prototype={
$1(d){var w=$.cWr()
return!w.b.test(d.c)},
$S:z+0}
A.c7g.prototype={
$1(d){return d.z!=null||d.a===D.dR},
$S:z+0}
A.c7h.prototype={
$1(d){var w
if(d.a!==D.bX){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c5h.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c5i.prototype={
$1(d){return d.a===D.dR},
$S:z+0}
A.c5j.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dQ)if(w!==D.bX)w=w===D.al&&$.j4().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c5l.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.c5m.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c6o.prototype={
$1(d){return d==="and"||d==="&"?d:A.lk(d)},
$S:21}
A.c7U.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.c7V.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c7W.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c7J.prototype={
$1(d){return C.b.B(this.a,new A.c7K(d))},
$S:17}
A.c7K.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c7L.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c7S(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.B(d,new A.c7M())||C.b.B(e,new A.c7N())?2.5:4)
else w=0
v=A.df(d)
u=A.df(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a3l()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.B(v,new A.c7O())
s=C.b.B(u,new A.c7P())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a3l()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.b0(t[q],new A.c7Q()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bX){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b3(p,0,o))>0&&k.$1(C.b.dF(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aC(new B.o(d,new A.c7R(),B.A(d).i("o<1>")))
if(l!=null){t=$.cWy()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c7S.prototype={
$1(d){var w=A.v1(d).length
return w+(J.dm(d,new A.c7T())?1:0)},
$S:z+17}
A.c7T.prototype={
$1(d){return d.z!=null||d.a===D.dR},
$S:z+0}
A.c7M.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.c7N.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.c7O.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c7P.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c7Q.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c7R.prototype={
$1(d){return d.a!==D.bX},
$S:z+0}
A.c7I.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bX){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dR)w=(q==null?null:q.a)!==D.bX
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bX||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a3l()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a3l()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.al){w=B.b("^(?:a|an|the|my|some)$",!0,!1,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a3l()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dQ&&q.a!==D.bX)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cWy()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cWy()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c5t.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:180}
A.c5X.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c5Y.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.c5Z.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c63.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c64.prototype={
$1(d){return d.e},
$S:491}
A.c65.prototype={
$1(d){return d.a===D.dR},
$S:z+0}
A.c66.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.U(v)
w=v}else w=!1
return w},
$S:6}
A.c67.prototype={
$1(d){return d.y},
$S:z+0}
A.c8_.prototype={
$1(d){return d.a!==D.bX},
$S:z+0}
A.c80.prototype={
$1(d){return d.b},
$S:z+4}
A.c7c.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c8c.prototype={
$1(d){return C.c.b5("@",C.c.P(this.a,0,d)).gt(0)},
$S:26}
A.c8d.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbm()-1)].a},
$S:77}
A.c8f.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lk(w)}return w},
$S:77}
A.c81.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c82.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c83.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c84.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c85.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bG9.prototype={
$1(d){return d.e},
$S:2}
A.bFx.prototype={
$2(d,e){return C.e.bk(Math.abs(d.a),Math.abs(e.a))},
$S:150}
A.bFy.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a5(w,100)===v},
$S:2}
A.bFz.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bFA.prototype={
$2(d,e){return C.e.bk(e.length,d.length)},
$S:60}
A.bFB.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bFC.prototype={
$2(d,e){return C.e.bk(d.a,e.a)},
$S:1300}
A.bFO.prototype={
$1(d){return d.Q},
$S:z+0}
A.bFP.prototype={
$1(d){return d.dy},
$S:2}
A.bFQ.prototype={
$1(d){return d.db!=null},
$S:2}
A.bG0.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bG1.prototype={
$1(d){return d.b},
$S:z+4}
A.bG2.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bG3.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bG4.prototype={
$1(d){return d!==this.a},
$S:2}
A.bG5.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bG6.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bG7.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bFR.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bFw.prototype={
$1(d){var w=$.cWr()
return!w.b.test(d.c)},
$S:z+0}
A.bFa.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bFb.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.bFc.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bFm.prototype={
$1(d){return d.a===D.iR},
$S:z+0}
A.bFn.prototype={
$1(d){return d.a===D.iR},
$S:z+0}
A.bFo.prototype={
$1(d){return d.a===D.dR},
$S:z+0}
A.bFp.prototype={
$1(d){return d.at},
$S:2}
A.bFq.prototype={
$1(d){return d.c},
$S:z+4}
A.bFr.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bFs.prototype={
$1(d){return A.lk(d.c)},
$S:z+4}
A.bFK.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bFL.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bIr.prototype={
$2(d,e){var w,v=B.d([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oZ(w,w))}return v},
$S:z+1}
A.bIs.prototype={
$1(d){return!d.e&&A.LT(d).j(0,this.a.b[1])},
$S:2}
A.bIt.prototype={
$1(d){return d.e},
$S:2}
A.bIE.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bIM.prototype={
$1(d){return d.dy},
$S:2}
A.bIU.prototype={
$1(d){var w=this.a.rU(d)
return w==null?null:B.aC(w.a)},
$S:147}
A.bIW.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1,!1),v=C.c.U(d)
return w.b.test(v)},
$S:3}
A.bIT.prototype={
$2(d,e){this.a.pc(d)
J.rv(d,e)
this.b.r.C(0,d)
return!0},
$S:1301}
A.bIN.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bIO.prototype={
$1(d){return d.bt(this.a)},
$S:9}
A.bIV.prototype={
$1(d){return this.a.ff(this.b,this.c.mq(d))},
$S:1302}
A.bIP.prototype={
$1(d){return d.bt(this.a.$1(d))},
$S:9}
A.bIQ.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bt(w.b)},
$S:9}
A.bIR.prototype={
$1(d){return d.bt(Math.abs(d.a)-this.a)},
$S:9}
A.bIS.prototype={
$1(d){return d.bt(Math.abs(d.a)-this.a)},
$S:9}
A.bIu.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bIv.prototype={
$1(d){return d.bt(Math.abs(d.a)-this.a)},
$S:9}
A.bIw.prototype={
$1(d){return d.bt(Math.abs(d.a)+this.a)},
$S:9}
A.bIx.prototype={
$1(d){return d.bt(this.a.$1(d))},
$S:9}
A.bIy.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bt(Math.abs(w)*v)},
$S:9}
A.bIz.prototype={
$1(d){return d.bt(Math.abs(d.a)-this.a.ff(this.b,D.cn))},
$S:9}
A.bIA.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a4(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bt(w+(u?v:-v))},
$S:9}
A.bIB.prototype={
$1(d){return d.bt(C.h.a4(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bIC.prototype={
$1(d){return d.bt(Math.abs(d.a)*this.a)},
$S:9}
A.bID.prototype={
$1(d){return d.bt(this.a.$1(d))},
$S:9}
A.bIF.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bt(w)},
$S:9}
A.bIG.prototype={
$1(d){return d.bt(Math.abs(d.a)-this.a)},
$S:9}
A.bIH.prototype={
$1(d){return Math.abs(d.a)===this.a.ff(this.b[0],this.c.mq(d))},
$S:2}
A.bII.prototype={
$1(d){return d.bt(this.a.ff(this.b[1],this.c.mq(d)))},
$S:9}
A.bIJ.prototype={
$1(d){return C.e.a5(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bIK.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bt(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bIL.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bt(this.a.ff(w,this.c.mq(d)))},
$S:9}
A.bJn.prototype={
$1(d){var w,v=C.b.hV(this.a,d)
if(v<0||v>3)return null
w=D.OL[v]
return B.d([D.uQ,A.oZ(w,w),D.FW],x.U)},
$S:z+20}
A.bJf.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.cY(u)
u=this.a
A.a2x(w,u.d,!1)
t=w.a
t=B.a3(new B.o(t,new A.bJd(),B.A(t).i("o<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bJe(u,v))},
$S:z+2}
A.bJd.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.bJe.prototype={
$1(d){var w=this.a.grg(),v=d.d
return C.e.a5(w.dq(B.ah(B.J(v),B.U(v),B.aa(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bJg.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.r5(v)
return w==null?null:this.b.$1(new A.bJc(w))},
$S:z+2}
A.bJc.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bJh.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bJi.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bJj.prototype={
$2(d,e){return this.a.length===2?D.dii:D.cKD},
$S:z+1}
A.bJk.prototype={
$2(d,e){return B.d([e[0],e[1],D.FV],x.U)},
$S:z+1}
A.bJl.prototype={
$2(d,e){var w=this.a,v=C.b.hV(w,new A.bJb(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.OL[u]
return B.d([D.uQ,A.oZ(w,w),D.FW],x.U)},
$S:z+2}
A.bJb.prototype={
$1(d){return A.LT(d).j(0,this.a.b[2])},
$S:2}
A.bJm.prototype={
$2(d,e){var w=C.b.hV(e,new A.bJa()),v=B.d([C.b.gE(e)],x.U)
C.b.C(v,C.b.dF(e,w))
v.push(D.FX)
C.b.C(v,C.b.b3(e,2,w))
return v},
$S:z+1}
A.bJa.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bIq.prototype={
$1(d){var w,v=d==null?null:this.a.rU(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gX(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gX(v.a):null},
$S:1303}
A.bI9.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIa.prototype={
$1(d){return d.bt(C.h.eA(Math.abs(d.a)/100)*100)},
$S:9}
A.bIb.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIi.prototype={
$1(d){return d.bt(d===this.a?this.b:this.c)},
$S:9}
A.bIj.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.ff(this.b[0],this.c.mq(d))
else w=!1
return w},
$S:2}
A.bIk.prototype={
$1(d){return d.bt(this.a.ff(this.b[1],this.c.mq(d)))},
$S:9}
A.bIl.prototype={
$1(d){return d.bt(this.a.ff(this.b,this.c.mq(d)))},
$S:9}
A.bIm.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bIn.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bIo.prototype={
$1(d){return d.bt(this.a)},
$S:9}
A.bIp.prototype={
$1(d){return d.bt(Math.abs(d.a)*this.a)},
$S:9}
A.bIc.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bId.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bt(Math.abs(w)+v)},
$S:9}
A.bIe.prototype={
$1(d){return d.bt(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bIf.prototype={
$1(d){return d.bt(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bIg.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bt(w)},
$S:9}
A.bIh.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bt(Math.abs(u)+w)},
$S:9}
A.bIX.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bIY.prototype={
$1(d){d.fB(this.a.a)
d.y=null
return d},
$S:9}
A.bIZ.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1,!1)
return w.b.test(d.c)},
$S:z+0}
A.bJ2.prototype={
$1(d){return d.a===D.dQ},
$S:z+0}
A.bJ3.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJ4.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bJ5.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJ6.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJ7.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJ8.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bJ9.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bJ_.prototype={
$2(d,e){return d+e.a},
$S:34}
A.bJ0.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lk(w)}},
$S:9}
A.bJ1.prototype={
$1(d){return d.bt(d===this.a?this.b:this.c)},
$S:9}
A.bJF.prototype={
$2(d,e){return new A.bD(D.a1,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bJG.prototype={
$1(d){var w=this.b.a,v=B.A(w).i("o<1>")
w=B.x(new B.o(w,new A.bJH(),v),v.i("v.E"))
return this.a.ff(d,w)},
$S:z+22}
A.bJH.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bJt.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.bJu.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.bJv.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.aq(v,null)
return w>1&&!C.b.gG(e).f?B.d([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bJx.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.aq(t,null)
t=C.b.gE(e)
return B.d([this.b.$2(t,C.h.a4(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bJy.prototype={
$2(d,e){var w=B.A(e).i("o<1>"),v=B.x(new B.o(e,new A.bJs(),w),w.i("v.E")),u=this.a.$1(C.b.gE(v))-this.b.ff(C.b.gG(v),D.cn)
return u>0?B.d([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bJs.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bJz.prototype={
$2(d,e){var w,v=B.A(e).i("o<1>"),u=B.x(new B.o(e,new A.bJr(),v),v.i("v.E"))
v=d.b[2]
v.toString
w=B.aq(v,null)
return w>1?B.d([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bJr.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bJA.prototype={
$2(d,e){var w=C.b.kX(e,new A.bJq()),v=C.b.gE(e),u=this.b.ff(C.b.gE(e),D.cn),t=d.b[3]
t.toString
t=B.d([this.a.$2(v,u*B.aq(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bJq.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bJB.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.aq(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kX(e,new A.bJp())
if(u!==C.b.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.d([],x.U)
for(p=C.b.b3(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.al){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bJp.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bJC.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bJD.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kX(e,new A.bJo())
return B.d([],x.U)},
$S:z+2}
A.bJo.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.bJE.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.ff(w.c,D.cn)
return v>0?B.d([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bJw.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.aIu.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aIv.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aIB.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aIo.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.d([],x.o),j=new A.aIp(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.U(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bH(s," account"))j.$2(C.c.P(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.es(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.es(s," ",0)&&s.length>6)j.$2(C.c.P(s,0,3)+" "+C.c.a8(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cBs[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.c_(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1,!1))
if(n&&t.c===p||C.b.B(l,new A.aIm(q))){for(o=J.a0(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.cf(k,new A.aIn())
return k},
$S:492}
A.aIp.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.c(d,e))},
$S:247}
A.aIm.prototype={
$1(d){return J.dm(this.a.a,new A.aIl(d))},
$S:3}
A.aIl.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ab(w,d)},
$S:3}
A.aIn.prototype={
$2(d,e){return C.e.bk(e.a.length,d.a.length)},
$S:493}
A.aIw.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aIx.prototype={
$1(d){return d.d},
$S:12}
A.aIq.prototype={
$1(d){return d.a==="cash"},
$S:494}
A.aIC.prototype={
$1(d){return d.a==="savings"},
$S:494}
A.aID.prototype={
$1(d){return!d.d},
$S:12}
A.aIz.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aIA.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.M8(u.b)!=null&&!D.eSB.j(0,u.b),s=this.b,r=C.c.oQ(C.c.P(s.gc3(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1,!1)
s=C.c.a8(s.gc3(),d.gbm())
s=w.b.test(s)}else s=!1
if(s)return v
return B.d([new A.bD(D.yb,new B.ar(e,new A.aIy(),B.A(e).i("ar<1,j>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aIy.prototype={
$1(d){return d.b},
$S:z+4}
A.aIr.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aIs.prototype={
$1(d){return d.c},
$S:z+4}
A.aIt.prototype={
$1(d){return!d.r&&A.xJ(d.b)===A.xJ(this.a.c)},
$S:6}
A.aIj.prototype={
$1(d){var w=$.dm3()
return!w.b.test(d.c)},
$S:z+0}
A.aIk.prototype={
$1(d){return d.b},
$S:z+4}
A.bV2.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bV3.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bV4.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVf.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bVq.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bVB.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bVM.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVN.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.df(A.cY(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bVO.prototype={
$1(d){var w,v=$.d09
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bV_(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bVP.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bVQ.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bV5.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bV6.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bV7.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bV8.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bV9.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVa.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bVb.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bVc.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bVd.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVe.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVg.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bVh.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bVi.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bVj.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bVk.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bVl.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bVm.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bVn.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bVo.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVp.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bVr.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bVs.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bVt.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bVu.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bVv.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVw.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bx(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bx(w)}return"refund rent deposit "+C.h.ar(v-w,2)},
$S:0}
A.bVx.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVy.prototype={
$1(d){var w,v=$.ay7(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bx(v)
u=d.h(0,3)
u.toString
u=v>A.bx(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bx(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ar(u-A.bx(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bVz.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bVA.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bVC.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bVD.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bVE.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bVF.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bVG.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bVH.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bVI.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bVJ.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVK.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bVL.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bV0.prototype={
$1(d){var w=this.a
return C.b.B(d.e.a,w.gb7(w))},
$S:z+3}
A.bV1.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bUX.prototype={
$1(d){var w=B.aI(["food","eat","groceries"],x.N)
return C.b.B(d.e.a,w.gb7(w))},
$S:z+3}
A.bVR.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bVS.prototype={
$1(d){var w=$.cWt()
return w.b.test(d)&&A.df(A.cY(d).a).length!==0},
$S:3}
A.bUY.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bUZ.prototype={
$1(d){d.toString
return A.bx(d)},
$S:1307}
A.bX9.prototype={
$1(d){return d.length!==0},
$S:3}
A.c_8.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bZR.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c03.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1,!1)
return C.c.U(B.C(d,w," "))},
$S:21}
A.c02.prototype={
$1(d){return this.a.$1(C.c.F(A.Ek(d),$.d6c(),""))},
$S:21}
A.c01.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bx(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ar(w,2)
else{v=v[0]
v.toString}return v},
$S:1308}
A.c_9.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_a.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.c_b.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.c_c.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.c_d.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_e.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.c_f.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.c_q.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.c_B.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_M.prototype={
$1(d){var w=$.d60(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c_X.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_Y.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_Z.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c0_.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c00.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.c_g.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c_h.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c_i.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bx(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bx(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.c_j.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.c_k.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c_l.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bx(u)
w=v[2]
w.toString
if(u>A.iM(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c_m.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u<A.bx(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c_n.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u<A.bx(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c_o.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_p.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.c_r.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.c_s.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.df(A.cY(v).a).length!==0){v=w[2]
v.toString
v=A.df(A.cY(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.c_t.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.c_u.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_v.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_w.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.c_x.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_y.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.c_z.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.c_A.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.c_C.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c_D.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u>A.bx(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c_E.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c_F.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c_G.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_H.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c_I.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c_J.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_K.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c_L.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c_N.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c_O.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c_P.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c_Q.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ar(A.bx(w)/2,2)},
$S:0}
A.c_R.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c_S.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c_T.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c_U.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c_V.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_W.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ar(A.bx(w)/2,2)},
$S:0}
A.c_7.prototype={
$2(d,e){return d+" "+C.h.ar(e,2)},
$S:1309}
A.c_6.prototype={
$1(d){var w=this.a
return w.gT1().j(0,d)?w.jb(d):null},
$S:77}
A.bZS.prototype={
$1(d){return C.c.U(d).length!==0},
$S:3}
A.c_5.prototype={
$2(d,e){var w
d.db=null
d.db=d.aW()
d.bt(e)
w=this.a
w.bP=w.bb=w.bx=""
return new B.I(this.b,C.j,B.aI([d],x.a))},
$S:1310}
A.bZT.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bZU.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bZW.prototype={
$1(d){return!d.e},
$S:2}
A.bZX.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bZY.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:483}
A.bZZ.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.c_3.prototype={
$1(d){var w=this.a
return B.aC(new B.o(w,new A.c_4(C.c.U(d).toLowerCase()),B.A(w).i("o<1>")))},
$S:147}
A.c_4.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.d(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.c__.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.c_0.prototype={
$1(d){return d.y!=null},
$S:2}
A.c_1.prototype={
$1(d){return d.y},
$S:445}
A.c_2.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bZV.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c0J.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.c0S.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c0T.prototype={
$1(d){return d.a},
$S:1311}
A.c0U.prototype={
$2(d,e){return e},
$S:20}
A.c08.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c0u.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1,!1)
w=B.dn(B.C(d,w,""))
return w==null?0:w},
$S:63}
A.c0b.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c0c.prototype={
$1(d){return d<J.aD(this.a)},
$S:17}
A.c0d.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c0m.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c09.prototype={
$1(d){var w,v,u,t=B.d([],x.R)
for(w=J.a0(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1312}
A.c0a.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aW()
e.$1(u)}w=this.a
w.bP=w.bb=w.bx=""
return new B.I(this.b,C.j,B.bv(d,x.a))},
$S:1313}
A.c0n.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c0o.prototype={
$1(d){return d.e},
$S:2}
A.c0p.prototype={
$1(d){return d.fB(this.a)},
$S:9}
A.c0q.prototype={
$1(d){return d.e=!1},
$S:9}
A.c0r.prototype={
$1(d){return d.bt(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.c0s.prototype={
$1(d){return d.bt(this.a)},
$S:9}
A.c0v.prototype={
$1(d){var w=B.d((""+d).split(""),x.s)
C.b.hj(w)
return C.b.h4(w)},
$S:41}
A.c0t.prototype={
$1(d){var w=this.a
return d.bt((C.e.S(w,10)*10+C.e.a5(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c0e.prototype={
$1(d){return d.bt(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.c0f.prototype={
$1(d){return d.fB(this.a)},
$S:9}
A.c0g.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lk(w)},
$S:9}
A.c0h.prototype={
$1(d){return d.e=!1},
$S:9}
A.c0i.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c0j.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.El(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c0k.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0l.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0X.prototype={
$1(d){return C.b.B(this.a,new A.c0Y(d))},
$S:3}
A.c0Y.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c0V.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0W.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c0O.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c0P.prototype={
$1(d){return d.e},
$S:2}
A.c0Q.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c0R.prototype={
$1(d){return d.e},
$S:2}
A.c0w.prototype={
$0(){var w,v,u,t,s,r,q,p=B.d([],x.R)
for(w=B.bj(this.a,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bP(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.c(w+s,v.gu()):B.a5(B.aW())
r=s.a
q=s.b
p.push(A.Bg(q,t.mI[r])?q:t.mI[r])}return p},
$S:234}
A.c0x.prototype={
$1(d){return A.P0(d,this.a)},
$S:2}
A.c0y.prototype={
$1(d){return d.e},
$S:2}
A.c0z.prototype={
$1(d){return A.P0(d,this.a)},
$S:2}
A.c0K.prototype={
$1(d){return d.length>2},
$S:3}
A.c0L.prototype={
$1(d){var w=this.a
return C.b.B(C.c.c_(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1,!1)),w.gb7(w))},
$S:2}
A.c0M.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.c0N.prototype={
$1(d){return d.e},
$S:2}
A.c0H.prototype={
$1(d){return C.c.U(C.c.F(d,B.b("^(?:the|my) ",!1,!1,!1),""))},
$S:21}
A.c0I.prototype={
$1(d){return d.length!==0},
$S:3}
A.c0G.prototype={
$1(d){return C.b.B(this.a,new A.c0F(d))},
$S:3}
A.c0F.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c0B.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ah(B.J(v),B.U(v),B.aa(v),0,0,0,0)}d.bt(C.h.a4(e/f))
v=B.ah(B.J(u),B.U(u)+f,B.aa(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.fc(C.az,1,u,v,w===!0)},
$S:1314}
A.c0A.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c0E.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aW()
v.bt(Math.abs(v.a)*d)
w=this.b
w.bP=w.bb=w.bx=""
return new B.I(this.c,C.j,B.aI([v],x.a))},
$S:465}
A.c0C.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0D.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.cau.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.cav.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.U(u))
return" "},
$S:0}
A.c9x.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9y.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9z.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c9K.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9V.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.ca5.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cag.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bH(v,"off")){v=B.b("\\d",!1,!1,!1)
w=C.c.P(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.cap.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.caq.prototype={
$1(d){var w=this.a,v=w.y,u=D.kx.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.car.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.cas.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9A.prototype={
$1(d){},
$S:10}
A.c9B.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9C.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9D.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9E.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))
v=v[2]
v.toString
w.f=A.bx(C.c.F(v,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9F.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9G.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9H.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9I.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9J.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9L.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9M.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kx.h(0,u[1])
u.toString
u=1/u}else{u=D.kx.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c9N.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.c9O.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.c9P.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9Q.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iM(C.c.U(t))
w=d.b[1]
w.toString
v.x=u+t*A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))
v.ax=!0},
$S:10}
A.c9R.prototype={
$1(d){},
$S:10}
A.c9S.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9T.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9U.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.c9W.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iM(C.c.U(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bx(C.c.F(q,B.b(s,!1,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.c.j(u,"each")){q=v
q.toString
q=!C.c.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bx(C.c.F(r,B.b(s,!1,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bx(C.c.F(q,B.b(s,!1,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bx(C.c.F(r,B.b(s,!1,!1,!1),""))},
$S:10}
A.c9X.prototype={
$1(d){},
$S:10}
A.c9Y.prototype={
$1(d){},
$S:10}
A.c9Z.prototype={
$1(d){},
$S:10}
A.ca_.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ca0.prototype={
$1(d){},
$S:10}
A.ca1.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ca2.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ca3.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ca4.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ca6.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bx(C.c.F(v,B.b("[.,]+$",!1,!1,!1),""))
w.at=!0},
$S:10}
A.ca7.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ca8.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kx.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.ca9.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iM(C.c.U(v))+1
w.Q=!0},
$S:10}
A.caa.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.cab.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.c_(u,B.b("[ ,]+",!1,!1,!1))
w=new B.o(u,new A.c9w(),B.A(u).i("o<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c9w.prototype={
$1(d){return!D.ePk.j(0,d)},
$S:3}
A.cac.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cad.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iM(C.c.U(w))},
$S:10}
A.cae.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.caf.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iM(C.c.U(w))}},
$S:10}
A.cah.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iM(C.c.U(w))}},
$S:10}
A.cai.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iM(C.c.U(v))+1}return w.z=v},
$S:10}
A.caj.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.cak.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iM(C.c.U(v))+1}return w.z=v},
$S:10}
A.cal.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.cam.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.can.prototype={
$1(d){},
$S:10}
A.cao.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cat.prototype={
$1(d){return A.jn(this.a,C.h.ar(d,d===C.h.iY(d)?0:2))},
$S:4}
A.aIF.prototype={
$1(d){var w=d.a
if(w!==D.bX)w=w===D.al&&$.j4().j(0,d.c)&&w!==D.a1
else w=!0
return w},
$S:z+0}
A.aIQ.prototype={
$1(d){return d.b},
$S:z+4}
A.aIR.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIS.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aJC.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJD.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aJE.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aJe.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.aJf.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aJh.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.aJi.prototype={
$1(d){return J.dm(this.a.a,new A.aJg(d))},
$S:2}
A.aJg.prototype={
$1(d){return A.Bg(this.a,d)},
$S:2}
A.aJj.prototype={
$1(d){var w=this.a
return C.b.B(B.d(d.c.toLowerCase().split(" "),x.s),w.gb7(w))},
$S:2}
A.aIT.prototype={
$1(d){return A.Bg(d,this.a)},
$S:2}
A.aIU.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:87}
A.aIV.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.cY(t).a
if(w.length!==1||C.b.gX(w).a!==D.a1){u=u[0]
u.toString
return u}v=C.b.gX(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ar(v.d/100,2):v.e)},
$S:0}
A.aIW.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aIX.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aJl.prototype={
$1(d){return d>=this.a||!J.cp(this.b,d).e},
$S:17}
A.aJy.prototype={
$1(d){var w=this.a
w.bP=w.bb=""
return new B.I(this.b,C.j,d)},
$S:1316}
A.aJm.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJn.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aJz.prototype={
$1(d){var w=A.cY(d).a,v=B.A(w)
return B.a3(new B.eo(new B.o(w,new A.aJA(),v.i("o<1>")),new A.aJB(),v.i("eo<1,t>")))},
$S:272}
A.aJA.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aJB.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aJq.prototype={
$1(d){return J.cp(this.a,d)},
$S:1317}
A.aJr.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aJs.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aJt.prototype={
$2(d,e){return d-Math.abs(J.cp(this.a,e).a)},
$S:20}
A.aJu.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aJk.prototype={
$1(d){return Math.abs(J.cp(this.a.a,d).a)},
$S:26}
A.aJv.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aJw.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJx.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:20}
A.aJo.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:20}
A.aJp.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:20}
A.aIG.prototype={
$1(d){return A.Bg(d.b,this.a.e9[d.a])},
$S:28}
A.aIH.prototype={
$1(d){return A.Bg(d,this.a)},
$S:2}
A.aII.prototype={
$1(d){return A.Bg(d.b,this.a.em[d.a])},
$S:28}
A.aIJ.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aIK.prototype={
$1(d){return d.dy},
$S:2}
A.aIL.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aIM.prototype={
$1(d){return d.dy},
$S:2}
A.aIN.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aIO.prototype={
$1(d){return A.P0(d,this.a)},
$S:2}
A.aIP.prototype={
$1(d){return A.Bg(d,this.a)},
$S:2}
A.aIE.prototype={
$1(d){var w
if(d.a===D.al){w=$.j4().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aIZ.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aJ_.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a1)if(w!==D.bX)w=w===D.al&&$.j4().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aJ0.prototype={
$1(d){return d.e},
$S:2}
A.aJ6.prototype={
$1(d){return d.e},
$S:2}
A.aJ7.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aJ8.prototype={
$1(d){return d.e},
$S:2}
A.aJ9.prototype={
$1(d){return d.e},
$S:2}
A.aJa.prototype={
$1(d){return d.dy},
$S:2}
A.aIY.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bj(d,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bP(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.c(w+s,v.gu()):B.a5(B.aW())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:131}
A.aJb.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aJc.prototype={
$1(d){return d.e},
$S:2}
A.aJd.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.P0(d,w.a)||A.P0(d,w.b)}else w=!1
return w},
$S:2}
A.aJ1.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aJ2.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aJ3.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aJ4.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a1)if(w!==D.bX)w=w===D.al&&$.j4().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aJ5.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.cDi.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.aGb.prototype={
$1(d){return d.glM()},
$S:z+4}
A.aG9.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aGa.prototype={
$2(d,e){return d+e.glM().length+1},
$S:z+26}
A.czG.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zh.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fu.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fu.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:496}
A.czF.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o="^(?:hundred|thousand|grand)$",n=p.a,m=n.a,l=p.b,k=!1
if(m+1<l.length)if(l[m]==="a"){k=B.b(o,!0,!1,!1)
w=l[n.a+1]
k=k.b.test(w)}if(k){++n.a
v=1}else v=p.c.$0()
if(v==null){n.a=m
return null}k=p.c
u=0
t=!1
for(;;){if(n.a<l.length){w=B.b(o,!0,!1,!1)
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
$S:496}
A.cDm.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.C(v,d,e)},
$S:181}
A.cDn.prototype={
$1(d){return D.fu.ad(d)||D.zh.ad(d)||d==="hundred"},
$S:3}
A.cAV.prototype={
$1(d){return new A.bD(D.a1,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cAG.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:41}
A.cAP.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a1}else w=!1
return w},
$S:17}
A.cAF.prototype={
$1(d){return d.a===D.a1},
$S:z+0}
A.cDk.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cDl(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cDl.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.U(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.bs(r,":")
p=C.c.P(r,0,q).split("=")
o=B.d([],t)
for(n=C.c.U(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.p_(o,B.cE(C.c.U(p[1])),e)
for(o=C.c.a8(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.U(o[l])
if(m.length!==0)u.cK(m,new A.cDj(j))}}},
$S:438}
A.cDj.prototype={
$0(){return this.a},
$S:z+29}
A.cDc.prototype={
$2(d,e){return C.c.b5(" ",e).gt(0)+1>d?C.c.b5(" ",e).gt(0)+1:d},
$S:178};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"djg","e2U",30)
w(A,"ekD","ehX",6)
v(A.GC.prototype,"gHA","d_",23)
w(A,"ekF","ebe",6)
w(A,"ekE","ebc",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j6,[A.cCG,A.cD7,A.cCN,A.cD5,A.cD3,A.cD4,A.cxz,A.cxE,A.cxJ,A.cvI,A.cxq,A.cxI,A.cD9,A.cDa,A.cDb,A.aHg,A.aHs,A.aHt,A.aHu,A.aHj,A.aHk,A.aHl,A.aHm,A.aHn,A.aHo,A.aHq,A.aHr,A.aHp,A.aHh,A.aHi,A.cDd,A.cDe,A.cDf,A.cDg,A.cDh,A.aHD,A.aHE,A.aHK,A.aHF,A.aHG,A.aHH,A.aHI,A.aHJ,A.aHA,A.aHB,A.aHC,A.aHx,A.aHy,A.c7G,A.c7E,A.c7F,A.c7H,A.c7A,A.c7B,A.c7z,A.c7x,A.c7C,A.c7D,A.c7y,A.c8s,A.c8t,A.c8h,A.c8i,A.c8m,A.c8o,A.c6m,A.c6n,A.c8v,A.c8w,A.c8x,A.c8y,A.c8z,A.c5d,A.c5e,A.c6u,A.c6p,A.c6q,A.c6r,A.c6s,A.c6t,A.c71,A.c7q,A.c7r,A.c7p,A.c7v,A.c7w,A.c6P,A.c6I,A.c6J,A.c6Y,A.c7_,A.c6d,A.c6c,A.c6b,A.c5v,A.c5w,A.c5x,A.c5I,A.c5J,A.c5K,A.c5L,A.c5N,A.c5u,A.c5M,A.c5O,A.c7e,A.c7f,A.c7g,A.c7h,A.c5h,A.c5i,A.c5j,A.c5l,A.c5m,A.c6o,A.c7U,A.c7V,A.c7W,A.c7J,A.c7K,A.c7S,A.c7T,A.c7M,A.c7N,A.c7O,A.c7P,A.c7Q,A.c7R,A.c7I,A.c5t,A.c5X,A.c5Y,A.c5Z,A.c63,A.c64,A.c65,A.c66,A.c67,A.c8_,A.c80,A.c7c,A.c8c,A.c8d,A.c8f,A.c81,A.c82,A.c83,A.c84,A.c85,A.bG9,A.bFy,A.bFz,A.bFB,A.bFO,A.bFP,A.bFQ,A.bG0,A.bG1,A.bG2,A.bG3,A.bG4,A.bG5,A.bG6,A.bG7,A.bFR,A.bFw,A.bFa,A.bFb,A.bFc,A.bFm,A.bFn,A.bFo,A.bFp,A.bFq,A.bFr,A.bFs,A.bFK,A.bFL,A.bIs,A.bIt,A.bIE,A.bIM,A.bIU,A.bIW,A.bIN,A.bIO,A.bIV,A.bIP,A.bIQ,A.bIR,A.bIS,A.bIu,A.bIv,A.bIw,A.bIx,A.bIy,A.bIz,A.bIA,A.bIB,A.bIC,A.bID,A.bIF,A.bIG,A.bIH,A.bII,A.bIJ,A.bIK,A.bIL,A.bJn,A.bJd,A.bJe,A.bJc,A.bJh,A.bJi,A.bJb,A.bJa,A.bIq,A.bI9,A.bIa,A.bIb,A.bIi,A.bIj,A.bIk,A.bIl,A.bIm,A.bIo,A.bIp,A.bIc,A.bId,A.bIe,A.bIf,A.bIg,A.bIh,A.bIX,A.bIY,A.bIZ,A.bJ2,A.bJ3,A.bJ4,A.bJ5,A.bJ6,A.bJ7,A.bJ8,A.bJ9,A.bJ0,A.bJ1,A.bJG,A.bJH,A.bJs,A.bJr,A.bJq,A.bJp,A.bJC,A.bJo,A.aIu,A.aIv,A.aIB,A.aIm,A.aIl,A.aIw,A.aIx,A.aIq,A.aIC,A.aID,A.aIz,A.aIy,A.aIr,A.aIs,A.aIt,A.aIj,A.aIk,A.bV2,A.bV3,A.bV4,A.bVf,A.bVq,A.bVB,A.bVM,A.bVN,A.bVO,A.bVP,A.bVQ,A.bV5,A.bV6,A.bV7,A.bV8,A.bV9,A.bVa,A.bVb,A.bVc,A.bVd,A.bVe,A.bVg,A.bVh,A.bVi,A.bVj,A.bVk,A.bVl,A.bVm,A.bVn,A.bVo,A.bVp,A.bVr,A.bVs,A.bVt,A.bVu,A.bVv,A.bVw,A.bVx,A.bVy,A.bVz,A.bVA,A.bVC,A.bVD,A.bVE,A.bVF,A.bVG,A.bVH,A.bVI,A.bVJ,A.bVK,A.bVL,A.bV0,A.bV1,A.bUX,A.bVR,A.bVS,A.bUY,A.bUZ,A.bX9,A.c_8,A.bZR,A.c03,A.c02,A.c_9,A.c_a,A.c_b,A.c_c,A.c_d,A.c_e,A.c_f,A.c_q,A.c_B,A.c_M,A.c_X,A.c_Y,A.c_Z,A.c0_,A.c00,A.c_g,A.c_h,A.c_i,A.c_j,A.c_k,A.c_l,A.c_m,A.c_n,A.c_o,A.c_p,A.c_r,A.c_s,A.c_t,A.c_u,A.c_v,A.c_w,A.c_x,A.c_y,A.c_z,A.c_A,A.c_C,A.c_D,A.c_E,A.c_F,A.c_G,A.c_H,A.c_I,A.c_J,A.c_K,A.c_L,A.c_N,A.c_O,A.c_P,A.c_Q,A.c_R,A.c_S,A.c_T,A.c_U,A.c_V,A.c_W,A.c_6,A.bZS,A.bZT,A.bZU,A.bZW,A.bZX,A.bZY,A.bZZ,A.c_3,A.c_4,A.c__,A.c_0,A.c_1,A.c_2,A.c0J,A.c0S,A.c0T,A.c08,A.c0u,A.c0b,A.c0c,A.c0m,A.c09,A.c0n,A.c0o,A.c0p,A.c0q,A.c0r,A.c0s,A.c0v,A.c0t,A.c0e,A.c0f,A.c0g,A.c0h,A.c0i,A.c0j,A.c0k,A.c0l,A.c0X,A.c0Y,A.c0V,A.c0W,A.c0O,A.c0P,A.c0Q,A.c0R,A.c0x,A.c0y,A.c0z,A.c0K,A.c0L,A.c0M,A.c0N,A.c0H,A.c0I,A.c0G,A.c0F,A.c0B,A.c0A,A.c0E,A.c0C,A.c0D,A.cau,A.cav,A.c9x,A.c9y,A.c9z,A.c9K,A.c9V,A.ca5,A.cag,A.cap,A.caq,A.car,A.cas,A.c9A,A.c9B,A.c9C,A.c9D,A.c9E,A.c9F,A.c9G,A.c9H,A.c9I,A.c9J,A.c9L,A.c9M,A.c9N,A.c9O,A.c9P,A.c9Q,A.c9R,A.c9S,A.c9T,A.c9U,A.c9W,A.c9X,A.c9Y,A.c9Z,A.ca_,A.ca0,A.ca1,A.ca2,A.ca3,A.ca4,A.ca6,A.ca7,A.ca8,A.ca9,A.caa,A.cab,A.c9w,A.cac,A.cad,A.cae,A.caf,A.cah,A.cai,A.caj,A.cak,A.cal,A.cam,A.can,A.cao,A.cat,A.aIF,A.aIQ,A.aIR,A.aJC,A.aJD,A.aJE,A.aJf,A.aJh,A.aJi,A.aJg,A.aJj,A.aIT,A.aIU,A.aIV,A.aIW,A.aIX,A.aJl,A.aJy,A.aJm,A.aJn,A.aJz,A.aJA,A.aJB,A.aJq,A.aJr,A.aJs,A.aJu,A.aJk,A.aJv,A.aJw,A.aIG,A.aIH,A.aII,A.aIJ,A.aIK,A.aIL,A.aIM,A.aIN,A.aIO,A.aIP,A.aIE,A.aIZ,A.aJ_,A.aJ0,A.aJ6,A.aJ7,A.aJ8,A.aJ9,A.aJa,A.aIY,A.aJb,A.aJc,A.aJd,A.aJ1,A.aJ2,A.aJ3,A.aJ4,A.aJ5,A.cDi,A.aGb,A.aG9,A.cDn,A.cAV,A.cAG,A.cAP,A.cAF])
w(B.lU,[A.cD6,A.cCH,A.cCI,A.cCJ,A.cCU,A.cCX,A.cCY,A.cCZ,A.cD_,A.cD0,A.cD1,A.cD2,A.cCK,A.cCL,A.cCM,A.cCO,A.cCP,A.cCQ,A.cCR,A.cCS,A.cCT,A.cCV,A.cCW,A.cxP,A.cvV,A.cvW,A.cvX,A.cw7,A.cwi,A.cwt,A.cwE,A.cwP,A.cx_,A.cxa,A.cxk,A.cvY,A.cvH,A.cvZ,A.cw_,A.cvG,A.cxl,A.cw0,A.cw1,A.cw2,A.aHw,A.aHz,A.c8p,A.c6w,A.c6x,A.c6y,A.c6A,A.c6B,A.c6C,A.c6D,A.c73,A.c7s,A.c7t,A.c7u,A.c6Q,A.c6R,A.c6L,A.c6N,A.c6O,A.c6S,A.c6T,A.c6U,A.c6e,A.c6f,A.c6g,A.c6h,A.c7L,A.bFx,A.bFA,A.bFC,A.bIr,A.bIT,A.bJf,A.bJg,A.bJj,A.bJk,A.bJl,A.bJm,A.bIn,A.bJ_,A.bJF,A.bJt,A.bJu,A.bJv,A.bJx,A.bJy,A.bJz,A.bJA,A.bJB,A.bJD,A.bJE,A.bJw,A.aIp,A.aIn,A.aIA,A.c01,A.c_7,A.c_5,A.bZV,A.c0U,A.c0d,A.c0a,A.aIS,A.aJe,A.aJt,A.aJx,A.aJo,A.aJp,A.aGa,A.cDm,A.cDl,A.cDc])
w(B.av,[A.qe,A.E9,A.aHf,A.aHv,A.ark,A.kB,A.zx,A.c9v,A.bD,A.qc,A.p_])
w(B.nR,[A.cqN,A.aIo,A.c0w,A.czG,A.czF,A.cDk,A.cDj])
v(A.GC,E.qs)
v(A.P_,E.ps)
v(A.tg,B.zy)})()
B.wO(b.typeUniverse,JSON.parse('{"GC":{"qs":[]},"P_":{"ps":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a4
return{l:w("Y<j,j>"),I:w("Y<j,k>"),M:w("a2<j>"),F:w("bD"),e:w("p_"),U:w("F<bD>"),k:w("F<qe>"),g:w("F<z<bD>>"),R:w("F<aO>"),O:w("F<cr>"),w:w("F<+(cW,j)>"),o:w("F<+(j,cr)>"),m:w("F<+(j,k)>"),c:w("F<+(t,z<k>)>"),f:w("F<+(k,j)>"),A:w("F<+(k,k,aO)>"),s:w("F<j>"),u:w("F<r>"),t:w("F<k>"),q:w("F<j?>"),B:w("qs"),v:w("bL<j,wB>"),C:w("ar<j,j>"),X:w("i6<j>"),a:w("aO"),d:w("cH"),N:w("j"),i:w("o<aO>"),p:w("o<cr>"),D:w("ir<j>"),V:w("t"),S:w("k"),T:w("j?"),H:w("er")}})();(function constants(){var w=a.makeConstList
D.al=new A.tg(0,"word")
D.anq=new A.bD(D.al,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bX=new A.tg(2,"sep")
D.FU=new A.bD(D.bX,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uQ=new A.bD(D.al,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.FV=new A.bD(D.al,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.ans=new A.bD(D.al,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fn=new A.tg(3,"fix")
D.ant=new A.bD(D.fn,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.FW=new A.bD(D.al,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.anu=new A.bD(D.al,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.FX=new A.bD(D.al,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.anv=new A.bD(D.al,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a1=new A.tg(1,"num")
D.dQ=new A.tg(4,"date")
D.iR=new A.tg(5,"rhythm")
D.yb=new A.tg(6,"pot")
D.dR=new A.tg(7,"cat")
D.cR1=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cO7=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eIz=new B.aF("account_balance_rounded",D.cR1,D.cO7)
D.d3D=w(["bargeld","bar","cash","wallet"],x.s)
D.cEd=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eJH=new B.aF("mdi_cash",D.d3D,D.cEd)
D.d6_=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cWZ=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eJd=new B.aF("",D.d6_,D.cWZ)
D.d3g=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eIr=new B.aF("",K.mg,D.d3g)
D.cBb=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cw5=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eJ6=new B.aF("",D.cBb,D.cw5)
D.diP=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cYP=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eJm=new B.aF("",D.diP,D.cYP)
D.cBs=w([D.eIz,D.eJH,D.eJd,D.eIr,D.eJ6,D.eJm],B.a4("F<+(j,z<j>,z<j>)>"))
D.anr=new A.bD(D.al,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cKD=w([D.uQ,D.anr,D.FV],x.U)
D.cn=w([],x.U)
D.OL=w(["first","second","third","fourth"],x.s)
D.anw=new A.bD(D.al,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dii=w([D.anw],x.U)
D.dSP={half:0,third:1,quarter:2,fifth:3}
D.kx=new B.Y(D.dSP,[2,3,4,5],x.I)
D.dW_={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dKd=new B.Y(D.dW_,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dS1={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fu=new B.Y(D.dS1,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dU3={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dL2=new B.Y(D.dU3,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dWt={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.h9=new B.Y(D.dWt,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dRW={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zh=new B.Y(D.dRW,[20,30,40,40,50,60,70,80,90],x.I)
D.dVO={two:0,three:1}
D.dLh=new B.Y(D.dVO,[2,3],x.I)
D.dRR={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dMP=new B.Y(D.dRR,[10,15,20,30,40,50,10,5,100],x.I)
D.dUF={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.WI=new B.Y(D.dUF,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dR_={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dNd=new B.Y(D.dR_,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dUS={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.WP=new B.Y(D.dUS,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dSe={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zl=new B.Y(D.dSe,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dQn={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kB=new B.Y(D.dQn,[1,2,3,4,5,6,7],x.I)
D.dQV={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qi=new B.Y(D.dQV,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dVm={h:0,t:1,q:2,fo:3,fi:4}
D.WV=new B.Y(D.dVm,[2,3,4,4,5],x.I)
D.dSt={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dNL=new B.Y(D.dSt,[G.kV,G.kW,G.kU,G.f3,G.kT,G.kS,G.kX,G.f3],B.a4("Y<j,+(eb,k)>"))
D.dRX={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.WY=new B.Y(D.dRX,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dTL={two:0,three:1,four:2}
D.dNW=new B.Y(D.dTL,[2,3,4],x.I)
D.e7R=new B.c("every month","")
D.e8_=new B.c("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.eew=new B.c("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.egA=new B.c("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.egJ=new B.c("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.ein=new B.c("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.ejc=new B.c("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.ejA=new B.c("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.emL=new B.c("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.eo5=new B.c("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.erl=new B.c("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.erq=new B.c("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.ess=new B.c("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.esw=new B.c("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.euk=new B.c("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.euE=new B.c("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.evq=new B.c("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.ewa=new B.c("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.eAf=new B.c("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eG7=new B.c("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eHe=new B.c("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dUh={"":0,and:1,my:2,the:3}
D.ePk=new B.a2(D.dUh,4,x.M)
D.dVu={it:0,that:1,this:2,one:3,first:4,second:5}
D.ePn=new B.a2(D.dVu,6,x.M)
D.dUz={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.ePw=new B.a2(D.dUz,14,B.a4("a2<av?>"))
D.dVA={savings:0,gov:1}
D.ePV=new B.a2(D.dVA,2,x.M)
D.dSd={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eQ8=new B.a2(D.dSd,11,x.M)
D.dSo={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eR1=new B.a2(D.dSo,7,x.M)
D.dRN={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eRg=new B.a2(D.dRN,35,x.M)
D.eRE=new B.eK([5,10,20,50,100,200],B.a4("eK<k>"))
D.dRv={says:0,said:1,thinks:2,remembers:3}
D.eSo=new B.a2(D.dRv,4,x.M)
D.dR5={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eSv=new B.a2(D.dR5,30,x.M)
D.dW6={cash:0,paypal:1,savings:2}
D.eSB=new B.a2(D.dW6,3,x.M)
D.dVy={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eSI=new B.a2(D.dVy,11,x.M)})();(function staticFields(){$.egB=B.D(x.N,B.a4("p_?"))
$.dje=!1
$.d09=null
$.df8=!1
$.uh=!1
$.d0r=!1
$.dfG=B.D(x.N,B.a4("cW"))
$.e3a=B.aI(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f2Z","ayk",()=>{var v=D.h9.gci()
return"(?:"+v.aa(v,"|")+")"})
w($,"f2z","dSo",()=>{var v,u,t,s=B.d([],B.a4("F<by<j,p_>>"))
for(v=$.Fj().gdr(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"f_u","cWD",()=>{var v=B.a4("F<E9>")
return B.bs(["pets",B.d([A.nt("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nt("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nt("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nt("Birds","birds?|v\xf6gel","bird"),A.nt("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nt("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.d([A.nt("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nt("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nt("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nt("Parking","parking|parken","park")],v),"transit",B.d([A.nt("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nt("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.d([A.nt("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nt("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nt("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a4("z<E9>"))})
w($,"eX5","dMQ",()=>{var v,u,t=B.d([],x.w)
for(v=D.dKd.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.c(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1,!1),u.b))}return t})
w($,"f5E","dV5",()=>{var v,u,t=B.d([],x.w)
for(v=D.dNd.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.c(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1,!1),u.b))}return t})
w($,"f7i","dWy",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1,!1))
w($,"f96","dYc",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1,!1))
w($,"eXW","dNC",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1,!1))
w($,"f0p","dQC",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1,!1))
w($,"f3C","dTc",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1,!1))
w($,"f4a","dTI",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1,!1))
w($,"eqr","axE",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d7C().gdr().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.axF().ad(t)&&!D.zl.ad(t)&&t!=="bucks")r.m(0,t,u.b)}r.m(0,"franc",s)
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
w($,"eqv","axF",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d7C().gdr().gH(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1,!1)))s.m(0,t,u.b)}return s})
w($,"eqn","axD",()=>{var v=B.db8(D.zl.gci(),!0,x.N)
C.b.C(v,$.axE().gci())
return A.cY4(v)})
w($,"equ","d3f",()=>A.xK("(?<![a-z])("+A.cY4($.axF().gci())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eqm","dlV",()=>A.xK("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cY4($.axF().gci())+")(?!\\d)"))
w($,"eqt","dm_",()=>B.b("^[$\xa3\u20ac]$",!0,!1,!1))
w($,"eqw","d3g",()=>{var v=$.axD()
return A.xK("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"eqp","dlX",()=>A.xK("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eqq","dlY",()=>A.xK("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"eqx","dm0",()=>A.xK("^\\s+(?:of\\s)"))
w($,"eqo","dlW",()=>A.xK("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.axD()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"eqs","dlZ",()=>A.xK("^\\W*("+$.axD()+")\\s(\\d\\d)\\W*$"))
w($,"eqz","dm2",()=>{var v=D.qi.gci()
return v.aa(v,"|")})
w($,"eqy","dm1",()=>{var v=$.dm2()
return A.xK("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.axD()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eVV","dLT",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1,!1))
w($,"eVZ","dLW",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1,!1))
w($,"eVX","dLV",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"eVP","dLO",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"eW_","dLX",()=>A.zS("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVW","dLU",()=>A.zS("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVH","dLI",()=>A.zS("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVR","dLQ",()=>A.zS("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eVU","dLS",()=>A.zS("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eVM","dLL",()=>A.zS("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eVO","dLN",()=>A.zS("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eVS","dLR",()=>A.zS("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eVK","dLK",()=>A.zS("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eVQ","dLP",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1,!1))
w($,"eVT","a3l",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1,!1))
w($,"eVL","cWy",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1,!1))
w($,"eW0","dLY",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1,!1))
w($,"eVJ","d6h",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1,!1))
w($,"eVY","d6i",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1,!1))
w($,"eVN","dLM",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1,!1))
w($,"eVI","dLJ",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1,!1))
w($,"eOG","dFp",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1,!1))
w($,"eOH","ay6",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1,!1))
w($,"eOI","cWr",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1,!1))
w($,"eOP","d5M",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1,!1))
w($,"eOQ","dFw",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1,!1))
w($,"eqD","dm3",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1,!1))
w($,"ePg","ay8",()=>A.w("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"ePn","dFR",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.d([new B.c(A.w("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.c(A.w("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.c(A.w("\\bincome protection\\b"),"life"),new B.c(A.w("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.c(A.w("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.c(A.w("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.c(A.w("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.c(A.w("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.c(A.w("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.c(A.w("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.c(A.w("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.c(A.w("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.c(A.w("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.c(A.w("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.c(A.w("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.c(A.w("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.c(A.w("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.c(A.w("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.c(A.w("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.c(A.w("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.c(A.w("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.c(A.w("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.c(A.w("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.c(A.w("\\binterest[ -]free\\b"),v),new B.c(A.w("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.c(A.w("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.c(A.w("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.c(A.w("\\bkey deposit\\b"),t),new B.c(A.w("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.c(A.w("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.c(A.w("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.c(A.w("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.c(A.w("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.c(A.w("\\bovertime (?=parking\\b)"),""),new B.c(A.w("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.c(A.w(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.c(A.w("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.c(A.w("\\b(?:owed|owe|paid) the irs\\b"),u),new B.c(A.w("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"ePq","dFS",()=>A.w("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"ePl","d5U",()=>A.w("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eP7","dFE",()=>A.w("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"ePr","dFT",()=>A.w("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"ePf","dFL",()=>A.w("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eP9","dFG",()=>A.w("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"ePb","ay7",()=>A.w("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"ePk","dFP",()=>A.w("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"ePj","dFO",()=>A.w("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"ePm","dFQ",()=>B.d([new B.c(A.w("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bV2()),new B.c(A.w("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bV3()),new B.c(A.w("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bV4()),new B.c(A.w("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bVf()),new B.c(A.w("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVq()),new B.c(A.w("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVB()),new B.c(A.w("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVM()),new B.c(A.w("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVN()),new B.c(A.w(y.a),new A.bVO()),new B.c(A.w("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bVP()),new B.c(A.w("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVQ()),new B.c(A.w("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bV5()),new B.c(A.w("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bV6()),new B.c(A.w("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bV7()),new B.c(A.w("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bV8()),new B.c(A.w("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bV9()),new B.c(A.w("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVa()),new B.c(A.w("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bVb()),new B.c(A.w("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bVc()),new B.c(A.w("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVd()),new B.c(A.w("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVe()),new B.c(A.w("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bVg()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVh()),new B.c(A.w("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bVi()),new B.c(A.w("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVj()),new B.c(A.w("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVk()),new B.c(A.w("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVl()),new B.c(A.w("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVm()),new B.c(A.w("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVn()),new B.c(A.w("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVo()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVp()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVr()),new B.c(A.w("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bVs()),new B.c(A.w("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVt()),new B.c(A.w("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVu()),new B.c(A.w("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVv()),new B.c(A.w("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bVw()),new B.c(A.w("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bVx()),new B.c(A.w("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bVy()),new B.c(A.w("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bVz()),new B.c(A.w("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bVA()),new B.c(A.w("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVC()),new B.c(A.w("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bVD()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bVE()),new B.c(A.w("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVF()),new B.c(A.w("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bVG()),new B.c(A.w("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bVH()),new B.c(A.w("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bVI()),new B.c(A.w("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVJ()),new B.c(A.w("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bVK()),new B.c(A.w("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bVL())],B.a4("F<+(cW,j(e_))>")))
w($,"ePs","dFU",()=>A.w("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"ePd","dFJ",()=>A.w("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"ePc","dFI",()=>A.w("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"ePh","dFM",()=>A.w("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"ePo","d5V",()=>A.w("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"ePi","dFN",()=>A.w("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"ePe","dFK",()=>A.w("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"ePa","dFH",()=>A.w(y.a))
w($,"ePp","cWt",()=>A.w("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eP8","dFF",()=>A.w("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"ePA","dG0",()=>C.b.b0(C.c.c_("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1,!1)),new A.bX9()).iA(0))
w($,"ePw","dFX",()=>A.w("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"ePv","dFW",()=>A.w("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"ePC","dG2",()=>A.w("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"ePz","dG_",()=>A.w("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"ePy","dFZ",()=>A.w("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"ePx","dFY",()=>A.w("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"ePB","dG1",()=>A.w("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eQd","dGE",()=>A.w("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eSn","dIF",()=>A.w("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"ePZ","dGp",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQJ","dH7",()=>A.w("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eTb","dJr",()=>A.w("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eQa","dGB",()=>A.w("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eR5","dHs",()=>A.w("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eRF","dHZ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eSz","dIQ",()=>A.w("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eSy","dIP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"ePT","dGj",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eQU","dHh",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eTj","dJz",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eT0","dJh",()=>A.w("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eQo","dGO",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eQe","dGF",()=>A.w("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eRk","d61",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eSk","dIC",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTm","dJC",()=>A.w("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eSo","dIG",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRr","dHM",()=>A.w("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eTy","dJO",()=>A.w("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eTd","dJt",()=>A.w("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRU","dIb",()=>A.w("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eQi","dGJ",()=>A.w("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eQl","dGM",()=>A.w("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eQK","dH8",()=>A.w("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eSX","dJd",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eSw","dIN",()=>A.w("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eSx","dIO",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQw","dGW",()=>A.w("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eRC","dHX",()=>A.w("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eR9","dHw",()=>A.w("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eQC","dH1",()=>A.w("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eSC","dIT",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eSb","dIt",()=>A.w("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eTz","dJP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eTx","dJN",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eQr","dGR",()=>A.w("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eRc","dHz",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eT8","dJo",()=>A.w("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eRy","dHT",()=>A.w("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eQu","dGU",()=>A.w("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"ePM","dGc",()=>A.w("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQb","dGC",()=>A.w("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQW","dHj",()=>A.w("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eSO","dJ4",()=>A.w(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eSJ","dJ_",()=>A.w("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eQy","dGY",()=>A.w("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eRm","dHH",()=>A.w("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eTv","dJL",()=>A.w("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"ePQ","dGg",()=>A.w("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eSl","dID",()=>A.w("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eRL","dI3",()=>A.w("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eRg","dHD",()=>A.w("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eQ1","dGs",()=>A.w("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eSP","dJ5",()=>A.w("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eRO","dI6",()=>A.w("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eTq","dJG",()=>A.w("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eRt","dHO",()=>A.w("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRq","dHL",()=>A.w("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eT4","dJl",()=>A.w("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eTC","dJS",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eSj","dIB",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eRi","dHE",()=>A.w("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eQj","dGK",()=>A.w("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eR7","dHu",()=>A.w("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eS8","dIq",()=>A.w("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eSf","dIx",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eSH","dIY",()=>A.w("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eQF","dH3",()=>A.w("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eRJ","dI2",()=>A.w("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eR4","dHr",()=>A.w("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eT3","dJk",()=>A.w("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eTu","dJK",()=>A.w("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eTt","dJJ",()=>A.w("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eQ_","dGq",()=>A.w("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eRd","dHA",()=>A.w("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eRl","dHG",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.d([new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.c(A.w("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.c(A.w("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eRa","dHx",()=>A.w("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eR8","dHv",()=>A.w("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eRD","d62",()=>B.d([A.w("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.w("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.w("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.w("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.w("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.w("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.w("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.w("\\b\\d (?:nil|to nothing|all)\\W*$"),A.w("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.w("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.w("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.w("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.w("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.w("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.w("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.w("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.w("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.w("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.w("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.w("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.w("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.w("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.w("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.w("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.w("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.w("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.w("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.w("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.w("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.w("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.w("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a4("F<cW>")))
w($,"eQ6","dGx",()=>B.d([A.w("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.w("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.w("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.w("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.w("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.w("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.w("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.w("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.w("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.w("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a4("F<cW>")))
w($,"eR6","dHt",()=>A.w("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eRY","dIf",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSi","dIA",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eTs","dJI",()=>A.w("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eSa","dIs",()=>A.w("\\b(?:each|per|a head|apiece)\\b"))
w($,"eQP","dHc",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRB","dHW",()=>A.w("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"ePI","dG8",()=>A.w("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eRn","dHI",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eT9","dJp",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eSp","dIH",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eTk","dJA",()=>A.w("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTE","dJU",()=>A.w("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eTD","dJT",()=>A.w("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eTw","dJM",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eTA","dJQ",()=>A.w("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSK","dJ0",()=>A.w("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eSU","dJa",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eR0","dHn",()=>A.w("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eSL","dJ1",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eQN","d5Z",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eQI","dH6",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eQh","dGI",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eRw","dHR",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSW","dJc",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTl","dJB",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eT6","dJm",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eTp","dJF",()=>A.w("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eQp","dGP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eQm","dGN",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTr","dJH",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"ePF","dG5",()=>A.w("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eRu","dHP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRv","dHQ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eSY","dJe",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eRs","dHN",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"ePJ","dG9",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eST","dJ9",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eS_","dIh",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eSs","d65",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSq","dII",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eSM","dJ2",()=>A.w("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eSg","dIy",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eSm","dIE",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eT1","dJi",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eRA","dHV",()=>A.w("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eRW","dId",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eRT","dIa",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eSt","dIK",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQB","dH0",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eS9","dIr",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePD","dG3",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"ePL","dGb",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRb","dHy",()=>A.w("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eQc","dGD",()=>A.w("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"ePP","dGf",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eQQ","dHd",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eSD","dIU",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eR_","d6_",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eT5","d66",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"ePU","dGk",()=>A.w("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"ePR","dGh",()=>A.w("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eRe","dHB",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eQD","d5Y",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eRE","dHY",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"ePY","dGo",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eTi","dJy",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eT2","dJj",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTh","dJx",()=>A.w("^(?:electric|gas|heating|power|energy)"))
w($,"ePK","dGa",()=>A.w("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQG","dH4",()=>A.w("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eRK","d63",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTn","dJD",()=>A.w("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePV","dGl",()=>A.w("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eRG","dI_",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eQA","dH_",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eQE","dH2",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eTo","dJE",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eRI","dI1",()=>A.w("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eR1","dHo",()=>A.w("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eSA","dIR",()=>A.w("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eQq","dGQ",()=>A.w("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eSd","dIv",()=>A.w("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eRR","d64",()=>A.w("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eRj","dHF",()=>A.w("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"ePH","dG7",()=>A.w("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"ePO","dGe",()=>A.w("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eS0","dIi",()=>A.w("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eR3","dHq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"ePN","dGd",()=>A.w("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eQn","d5X",()=>A.w("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eSZ","dJf",()=>A.w("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eQ2","dGt",()=>A.w("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eQf","dGG",()=>A.w("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eQg","dGH",()=>A.w("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eSh","dIz",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eS5","dIn",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eS3","dIl",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRV","dIc",()=>A.w("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eQM","dHa",()=>A.w("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQO","dHb",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eTB","dJR",()=>A.w("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eRH","dI0",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eSS","dJ8",()=>A.w("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"ePE","dG4",()=>A.w("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eRS","dI9",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eQ9","dGA",()=>A.w("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eQk","dGL",()=>A.w("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eSN","dJ3",()=>A.w("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eRZ","dIg",()=>A.w("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"ePG","dG6",()=>A.w("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eRp","dHK",()=>A.w("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eSV","dJb",()=>A.w("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eTg","dJw",()=>A.w("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eS1","dIj",()=>A.w("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eQR","dHe",()=>A.w("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eSQ","dJ6",()=>A.w("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eQ4","dGv",()=>A.w("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eQt","dGT",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eQv","dGV",()=>A.w("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eRx","dHS",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eSF","dIW",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eQV","dHi",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eQ7","dGy",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQz","dGZ",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eQ8","dGz",()=>A.w("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eSE","dIV",()=>A.w("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eSu","dIL",()=>A.w("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eTc","dJs",()=>A.w("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eTf","dJv",()=>A.w("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eRz","dHU",()=>A.w("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eRh","d60",()=>A.w("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eSr","dIJ",()=>A.w("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eT7","dJn",()=>A.w("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eSv","dIM",()=>A.w("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQ0","dGr",()=>A.w("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQL","dH9",()=>A.w("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQT","dHg",()=>A.w("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eS6","dIo",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eRX","dIe",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eQs","dGS",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eSI","dIZ",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eSc","dIu",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eSe","dIw",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eQ3","dGu",()=>A.w("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQZ","dHm",()=>A.w("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eS4","dIm",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eSG","dIX",()=>A.w("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQS","dHf",()=>A.w("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQ5","dGw",()=>A.w("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSB","dIS",()=>A.w("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQX","dHk",()=>A.w("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eS7","dIp",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.d([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.egA,D.eAf,D.esw,D.ejA,D.eew,D.egJ,D.emL,D.eG7,D.ess,D.evq,D.eHe,D.euE,D.erl,D.ejc,D.euk,D.erq,D.eo5,D.e8_,D.ein,D.ewa],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.c(A.w(q+o.a+"\\W*$"),o.b))}m.push(new B.c(A.w("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.c(A.w("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.c(A.w("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.c(A.w("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.c(A.w("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eSR","dJ7",()=>A.w("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eQH","dH5",()=>A.w("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eQY","dHl",()=>A.w("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eS2","dIk",()=>A.w("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eRP","dI7",()=>A.w("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eRQ","dI8",()=>A.w("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eRM","dI4",()=>A.w("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eR2","dHp",()=>A.w("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eTe","dJu",()=>A.w("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eT_","dJg",()=>A.w("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"ePX","dGn",()=>A.w("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eRf","dHC",()=>A.w("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eQx","dGX",()=>A.w("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eTa","dJq",()=>A.w("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eRo","dHJ",()=>A.w("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"ePS","dGi",()=>A.w("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"ePW","dGm",()=>A.w("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eRN","dI5",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eTP","dK3",()=>A.w("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eVl","d6f",()=>A.w("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eUp","dKB",()=>A.w("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eUG","d6a",()=>A.w("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eUw","d69",()=>A.w("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eU8","cWu",()=>A.w("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eVr","dLu",()=>A.w("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eU5","dKj",()=>A.w("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eUK","dKU",()=>A.w("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eVa","dLh",()=>A.w("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eVt","dLw",()=>A.w("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eUf","d68",()=>A.w("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eTG","dJW",()=>A.w("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eUW","dL3",()=>A.w("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eUm","dKy",()=>A.w("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eU6","dKk",()=>A.w("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eUx","dKI",()=>A.w("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eV8","dLf",()=>A.w("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eUr","dKD",()=>A.w("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eUM","d6b",()=>A.w("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eVm","dLq",()=>A.w("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eTT","dK7",()=>A.w("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eUk","dKw",()=>A.w("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eV1","dL9",()=>A.w("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eU3","dKh",()=>A.w("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eVw","dLz",()=>A.w("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eTR","dK5",()=>A.w("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eUz","dKK",()=>A.w("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eTX","dKb",()=>A.w("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVy","dLB",()=>A.w("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eUe","dKr",()=>A.w("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eU4","dKi",()=>A.w("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eUt","dKF",()=>A.w("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eVC","dLF",()=>A.w("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eVB","dLE",()=>A.w("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eUE","dKP",()=>A.w("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eUl","dKx",()=>A.w("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eUg","dKs",()=>A.w("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eVk","d6e",()=>A.w("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eUZ","dL6",()=>A.w("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eUL","dKV",()=>A.w("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eUn","dKz",()=>A.w("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eV6","dLd",()=>A.w("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eU9","dKm",()=>A.w("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eVx","dLA",()=>A.w("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eUN","dKW",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eTL","dK0",()=>A.w("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eUv","dKH",()=>A.w("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eUc","dKp",()=>A.w("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eTV","dK9",()=>A.w("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eUO","dKX",()=>A.w("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eTF","dJV",()=>A.w("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eVs","dLv",()=>A.w("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUY","dL5",()=>A.w("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eUH","dKR",()=>A.w("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eUA","dKL",()=>A.w("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eVe","dLl",()=>A.w("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eVu","dLx",()=>A.w("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eVi","d6d",()=>A.w("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eUD","dKO",()=>A.w("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eTS","dK6",()=>A.w("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eTU","dK8",()=>A.w("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eV7","dLe",()=>A.w("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eUU","dL1",()=>A.w("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eUT","dL0",()=>A.w("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eUd","dKq",()=>A.w("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eVb","dLi",()=>B.d([A.w("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.w("\\d # (?:a|per) head\\W*$"),A.w("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.w("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.w("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.w("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.w("\\bfound .* in # my "),A.w("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.w("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.w("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.w("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.w("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.w("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.w("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bice # cream\\b|^\\W*paid # with \\d"),A.w("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\b(?:first|second|third) class # ticket\\b"),A.w("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.w("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.w("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.w("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.w("\\bless than # (?:usual|normal|before)\\W*$"),A.w("\\bblack # friday\\b"),A.w("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.w("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.w("^\\W*size \\d+ # [a-z]"),A.w("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.w("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.w("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.w("\\blast (?:night|week|weekend)'?s # [a-z]"),A.w("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.w("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.w("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.w("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.w("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.w("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bthe day after # tomorrow\\b"),A.w("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bnew category for # (?:it|that|this|them)\\W*$"),A.w("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.w("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.w("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.w("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.w("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.w("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.w("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.w("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.w("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.w("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.w("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.w("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.w("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.w("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.w("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.w("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.w("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.w("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.w("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.w("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.w("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.w("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.w("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.w("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.w("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.w("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.w("^\\W*half (?:of )?(?:the )?# "),A.w("\\bcategory for # (?:it|that)\\W*$"),A.w("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.w("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.w("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.w("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a4("F<cW>")))
w($,"eUS","dL_",()=>A.w("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eUb","dKo",()=>A.w("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eVh","dLo",()=>A.w("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUj","dKv",()=>A.w("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eVc","dLj",()=>A.w("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eUF","dKQ",()=>A.w("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eVv","dLy",()=>A.w("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eU2","dKg",()=>A.w("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eTQ","dK4",()=>A.w("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eUa","dKn",()=>A.w("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eUP","dKY",()=>A.w("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eVj","dLp",()=>A.w("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eUh","dKt",()=>A.w("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eUi","dKu",()=>A.w("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eTW","dKa",()=>A.w("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUo","dKA",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eUV","dL2",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eUJ","dKT",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eUu","dKG",()=>A.w("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eUs","dKE",()=>A.w("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUy","dKJ",()=>A.w("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eVo","dLs",()=>A.w("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eVd","dLk",()=>A.w("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eTK","dK_",()=>A.w("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eV4","d6c",()=>A.w("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eV9","dLg",()=>A.w("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eTN","dK1",()=>A.w("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eV2","dLa",()=>A.w("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eU1","a3k",()=>B.b("\\d",!0,!1,!1))
w($,"eVp","dLt",()=>A.w("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eTY","dKc",()=>A.w("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eTM","d67",()=>A.w("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eUC","dKN",()=>A.w("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eVq","d6g",()=>A.w("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eTJ","dJZ",()=>A.w("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVg","dLn",()=>A.w("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eVf","dLm",()=>A.w("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eTO","dK2",()=>A.w("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eUX","dL4",()=>A.w("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eUR","cWv",()=>A.w("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eU0","dKf",()=>A.w("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eV3","dLb",()=>A.w("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eTI","dJY",()=>A.w("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eTH","dJX",()=>A.w("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eV5","dLc",()=>A.w("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eVn","dLr",()=>A.w("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eUQ","dKZ",()=>A.w("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eUB","dKM",()=>A.w("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eU7","dKl",()=>A.w("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eVA","dLD",()=>A.w("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eVz","dLC",()=>A.w("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eTZ","dKd",()=>A.w("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eU_","dKe",()=>A.w("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eV0","dL8",()=>A.w("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eUq","dKC",()=>A.w("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eUI","dKS",()=>A.w("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eV_","dL7",()=>A.w("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eW7","ay9",()=>A.w("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eWj","dMc",()=>A.w("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eWb","dM5",()=>A.w("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eW6","dM1",()=>A.w("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eW9","dM3",()=>A.w("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eWc","dM6",()=>A.w("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eWd","dM7",()=>A.w("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eWi","dMb",()=>A.w("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eWh","dMa",()=>A.w("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eWe","dM8",()=>A.w("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eWa","dM4",()=>A.w("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eWk","dMd",()=>A.w("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eWf","d6j",()=>A.w("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eWg","dM9",()=>A.w("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eW8","dM2",()=>A.w("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"eqH","pY",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1,!1))
w($,"erG","axH",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1,!1))
w($,"ery","dmK",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1,!1))
w($,"er4","dmm",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1,!1))
w($,"erH","dmQ",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1,!1))
w($,"ert","dmF",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1,!1))
w($,"eqU","dmc",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1,!1))
w($,"erx","dmJ",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1,!1))
w($,"eqS","d3k",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1,!1))
w($,"erk","dmz",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1,!1))
w($,"ero","dmC",()=>B.b("^\\W*percent\\b",!1,!1,!1))
w($,"er6","dmo",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1,!1))
w($,"er1","dmj",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1,!1))
w($,"er7","dmp",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1,!1))
w($,"eqP","dma",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1,!1))
w($,"eqR","dmb",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1,!1))
w($,"erj","dmy",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1,!1))
w($,"eqX","dmf",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1,!1))
w($,"er8","d3m",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1,!1))
w($,"erw","dmI",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1,!1))
w($,"erm","a2W",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1,!1))
w($,"erA","dmL",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1,!1))
w($,"erh","dmw",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1,!1))
w($,"erB","dmM",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1,!1))
w($,"erq","dmD",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1,!1))
w($,"ern","dmB",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1,!1))
w($,"eqQ","d3j",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1,!1))
w($,"eqY","dmg",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1,!1))
w($,"eqV","dmd",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1,!1))
w($,"eqI","cVE",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1,!1))
w($,"erD","dmO",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1,!1))
w($,"eqF","dm4",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"er0","dmi",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"erF","dmP",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1,!1))
w($,"er3","dml",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1,!1))
w($,"er2","dmk",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1,!1))
w($,"erC","dmN",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1,!1))
w($,"eqE","d3h",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1,!1))
w($,"ere","cVF",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1,!1))
w($,"erd","dmu",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cVF().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1,!1))
w($,"erc","dmt",()=>B.b($.cVF().a+"\\W*$",!1,!1,!1))
w($,"eru","dmG",()=>A.w("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"er_","dmh",()=>A.w("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"erz","d3p",()=>A.w("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"er9","dmq",()=>A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"eqJ","dm6",()=>A.w("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"erp","d3n",()=>A.w("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"erE","cVH",()=>A.w("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"erv","dmH",()=>A.w("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"err","dmE",()=>A.w("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"eri","dmx",()=>A.w("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"eqW","dme",()=>A.w("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eqG","dm5",()=>A.w("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"era","dmr",()=>A.w("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"erg","dmv",()=>A.w("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"erf","cVG",()=>A.w("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"eqZ","d3l",()=>A.w("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"erb","dms",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1,!1))
w($,"eqK","dm7",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1,!1))
w($,"erl","dmA",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1,!1))
w($,"eqN","d3i",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1,!1))
w($,"eqM","dm8",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1,!1))
w($,"eqT","ld",()=>B.b("\\d",!0,!1,!1))
w($,"eqL","axG",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1,!1))
w($,"eqO","dm9",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1,!1))
w($,"er5","dmn",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1,!1))
w($,"ers","d3o",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1,!1))
w($,"f2Y","a3o",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1,!1))
w($,"eYC","cWA",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1,!1))
w($,"f5v","dUX",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1,!1))
w($,"fbi","Fj",()=>new A.cDk().$0())
w($,"fbf","dZQ",()=>{var v=$.Fj().gci()
return v.cd(v,0,new A.cDc(),x.S)})
w($,"fbg","dZR",()=>{var v,u,t=B.D(B.a4("cW"),x.N)
for(v=D.dL2.gdr(),v=v.gH(v);v.k();){u=v.gu()
t.m(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1,!1),u.b)}return t})
w($,"fbc","dZO",()=>H.d1H("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"fbd","j4",()=>H.d1H("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"fbe","dZP",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1,!1))
w($,"fbh","dZS",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1,!1))
w($,"fbk","d7C",()=>{var v,u="kr",t=x.N
t=B.iE($.d7f(),t,t)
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
t.C(0,E.dD("USD",B.d(["american"],v),F.eb,C.bp))
t.C(0,E.dD("AUD",B.d(["australian","aussie"],v),F.eb,C.bp))
t.C(0,E.dD("CAD",B.d(["canadian"],v),F.eb,C.bp))
t.C(0,E.dD("HKD",B.d(["hong kong"],v),F.eb,C.bp))
t.C(0,E.dD("NZD",B.d(["new zealand","kiwi"],v),F.eb,C.bp))
t.C(0,E.dD("SGD",B.d(["singapore"],v),F.eb,C.bp))
t.C(0,E.dD("CZK",B.d(["czech"],v),B.d(["crowns","koruna"],v),C.bp))
t.C(0,E.dD("DKK",B.d(["danish"],v),B.d(["crowns","kroner","krone"],v),C.bp))
t.C(0,E.dD("NOK",B.d(["norwegian"],v),B.d(["crowns","kroner","krone"],v),C.bp))
t.C(0,E.dD("SEK",B.d(["swedish"],v),B.d(["crowns","kronor","krona"],v),C.bp))
t.C(0,E.dD("ISK",B.d(["icelandic"],v),B.d(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bp))
t.C(0,E.dD("PLN",B.d(["polish"],v),B.d(["zloty","zlotys","z\u0142oty"],v),C.bp))
t.C(0,E.dD("BRL",B.d(["brazilian"],v),B.d(["real","reais","reals"],v),C.bp))
t.C(0,E.dD("CNY",B.d(["chinese"],v),B.d(["yuan"],v),C.bp))
t.C(0,E.dD("HUF",B.d(["hungarian"],v),B.d(["forint","forints"],v),C.bp))
t.C(0,E.dD("IDR",B.d(["indonesian"],v),B.d(["rupiah","rupiahs"],v),C.bp))
t.C(0,E.dD("ILS",B.d(["israeli"],v),B.d(["shekel","shekels"],v),C.bp))
t.C(0,E.dD("INR",B.d(["indian"],v),B.d(["rupee","rupees"],v),C.bp))
t.C(0,E.dD("JPY",B.d(["japanese"],v),B.d(["yen"],v),C.bp))
t.C(0,E.dD("KRW",B.d(["korean","south korean"],v),B.d(["won"],v),C.bp))
t.C(0,E.dD("MXN",B.d(["mexican"],v),B.d(["peso","pesos"],v),C.bp))
t.C(0,E.dD("PHP",B.d(["philippine","filipino"],v),B.d(["peso","pesos"],v),C.bp))
t.C(0,E.dD("MYR",B.d(["malaysian"],v),B.d(["ringgit","ringgits"],v),C.bp))
t.C(0,E.dD("RON",B.d(["romanian"],v),B.d(["lei","leu"],v),C.bp))
t.C(0,E.dD("THB",B.d(["thai"],v),B.d(["baht"],v),C.bp))
t.C(0,E.dD("TRY",B.d(["turkish"],v),B.d(["lira","liras"],v),C.bp))
t.C(0,E.dD("ZAR",B.d(["south african"],v),B.d(["rand"],v),C.bp))
t.m(0,"euro","EUR")
t.m(0,"euros","EUR")
t.m(0,"\u20ac","EUR")
return t})})()};
(a=>{a["AgSfph5sgof6RdyPxR/vY+AUENY="]=a.current})($__dart_deferred_initializers__);
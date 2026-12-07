import json,subprocess
T={'d1_post':(470,1196),'d3_carousel_1':(560,1189),'d3_carousel_2':(600,1209),'d3_carousel_3':(600,1207),'d3_carousel_4':(600,1209),'d3_carousel_5':(600,1209),'d3_carousel_6':(600,1209),'d3_carousel_7':(640,1199),'d6_team':(470,1189)}
I=[
dict(n='d1_post',label='CASE STUDY',l1='We built our own CRM.',l2='Now we build yours.',foot='Leads, follow-ups and your team in one place.'),
dict(n='d3_carousel_1',label='5 SIGNS',l1='5 signs your business',l2='has outgrown the notebook.',size=68,swipe='1 / 7'),
dict(n='d3_carousel_2',label='5 SIGNS',num='01',l1='Leads get lost',l2='in the inbox.',body='Facebook, WhatsApp, calls. Nobody knows who replied, who is waiting, or who went cold.',swipe='2 / 7'),
dict(n='d3_carousel_3',label='5 SIGNS',num='02',l1='Follow-ups live',l2="in someone's memory.",body='The money is in the second and third message. Without reminders, they never get sent.',swipe='3 / 7'),
dict(n='d3_carousel_4',label='5 SIGNS',num='03',l1="You don't know",l2='your real numbers.',body='How many leads this month? How many closed? If the answer is "around", you are guessing.',swipe='4 / 7'),
dict(n='d3_carousel_5',label='5 SIGNS',num='04',l1='Your team waits',l2='to be told what to do.',body='Every morning starts with "what should I do today?" and ends with nothing tracked.',swipe='5 / 7'),
dict(n='d3_carousel_6',label='5 SIGNS',num='05',l1='Good people',l2='lose motivation.',body='When effort is invisible, your best staff stop pushing. Scores and wins change that.',swipe='6 / 7'),
dict(n='d3_carousel_7',label='THE FIX',l1='We fix all five',l2='with one system.',body='A CRM built around how your business already works. Leads, follow-ups, tasks and your team, in one place.<br>We run our own agency on it.',foot='Free demo in 24 hours. Message us “DEMO”.'),
dict(n='d6_team',label='YOUR TEAM',l1='A team that knows',l2='what to do today.',foot='Daily plans, tasks and a leaderboard.'),
]
for it in I:
    t,b=T[it['n']]
    subprocess.run(['python3','map.py','/tmp/c/%s.jpg'%it['n'],'crop_%s.png'%it['n'],str(t-40),str(b+(16 if it['n']=='d3_carousel_7' else 28)),'56,%d,1023,%d,44'%(t,b+4)],check=True)
    it['crop']='crop_%s.png'%it['n'];it['out']='out/%s.jpg'%it['n'];it['pad']=40
json.dump(I,open('cfg.json','w'))

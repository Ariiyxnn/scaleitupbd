# Page content for tools/pages_v7.py (executed inside it).
# ---------------- SHARED SECTIONS (styled by assets/preview-v8/fx.css) ----------------
def stats(eyb, h, items, lead=''):
    # items: (number, suffix, label)
    return ('<section class="bg-d sec fx-dark"><div class="wrap">' + head2(eyb, h, lead) + '<div class="fxst">' + ''.join(
        f'<div class="stat fx3 card" style="--i:{k}"><div class="sn"><span data-count="{n}">{n}</span><em>{suf}</em></div><p>{lab}</p></div>'
        for k, (n, suf, lab) in enumerate(items)) + '</div></div></section>')
def includes(eyb='Every project', h='What every project<br>comes with.', lead='No matter the size, these are always included.'):
    items = [('01', 'A free working demo', 'Built for your business within 24 hours, before you pay anything.'),
             ('02', 'A fixed written quote', 'One price, agreed before we start. Extras are priced before we do them.'),
             ('03', 'Built for phones first', 'Fast on mobile data, because that is where your customers are.'),
             ('04', 'Tested with real messages', 'Every flow is tried end to end before your customers ever see it.'),
             ('05', 'Handover and training', 'Every account, file and login is yours, and your team knows how to use it.'),
             ('06', '90 days of free fixes', 'Anything that stops working as agreed is fixed free after launch.')]
    return ('<section class="wrap sec">' + head2(eyb, h, lead) + '<div class="inc">' + ''.join(
        f'<div class="inc-i fx3" style="--i:{k}"><span class="inc-n">{n}</span><h3 class="h3">{t}</h3><p class="p">{d}</p></div>' for k, (n, t, d) in enumerate(items)) + '</div></section>')
def compare():
    Y, N, S = '<i class="y" role="img" aria-label="Yes"></i>', '<i class="n" role="img" aria-label="No"></i>', '<i class="s" role="img" aria-label="Sometimes"></i>'
    cols = ['ScaleItUp', 'Freelancer', 'Large agency', 'DIY AI tools']
    rows = [('Working demo before you pay', [Y, S, N, '<b>You build it</b>']),
            ('Fixed price in writing', [Y, S, Y, Y]),
            ('Live in days, not months', [Y, S, N, S]),
            ('WhatsApp, sheets and website connected', [Y, S, Y, N]),
            ('Fixes and support after launch', ['<b>90 days free</b>', S, '<b>Paid</b>', N]),
            ('Every account and file is yours', [Y, S, S, Y]),
            ('Bangla, English and Hindi', [Y, S, S, S]),
            ('Cost for a growing business', ['<b>From ৳1,499</b>', '<b>Varies</b>', '<b>High</b>', '<b>Your time</b>'])]
    head = '<div class="cmp-r cmp-h"><div></div>' + ''.join(f'<div{" class=\"me\"" if k == 0 else ""}>{c}</div>' for k, c in enumerate(cols)) + '</div>'
    body = ''.join(f'<div class="cmp-r fx3" style="--i:{k}"><div class="cmp-l">{t}</div>' + ''.join(f'<div{" class=\"me\"" if j == 0 else ""} data-c="{cols[j]}">{v}</div>' for j, v in enumerate(vals)) + '</div>' for k, (t, vals) in enumerate(rows))
    return ('<section class="bg-d sec fx-dark"><div class="wrap">' + head2('How we compare', 'Why owners pick us<br>over the usual options.', 'An honest look. A good freelancer or agency can be the right choice too, and we will tell you when a free tool is enough.')
            + '<div class="cmp">' + head + body + '</div><div class="cmp cmp-k" style="border:0;background:none;margin-top:18px"><span>' + Y + 'Yes</span><span>' + S + 'Sometimes</span><span>' + N + 'No</span></div></div></section>')
def stack():
    tools = ['WhatsApp', 'Messenger', 'Instagram', 'Facebook Pages', 'Google Sheets', 'Gmail', 'Google Maps', 'Google Calendar', 'bKash', 'Meta Ads', 'Your website', 'Your domain']
    return ('<section class="wrap sec">' + head2('Works with your tools', 'Built on what you<br>already use.', 'No new app for your customers to download and nothing for your team to learn from scratch.')
            + '<div class="stk">' + ''.join(f'<span class="fx3" style="--i:{k}">{t}</span>' for k, t in enumerate(tools)) + '</div></section>')
# ---------------- SERVICES ----------------
SERV = [
 ('ai', 'AI agents', '24–48 hours', 'w-insights', 'An AI agent that answers your customers.',
  'It replies on Facebook, WhatsApp, Instagram or your website in seconds, in Bangla, English or Hindi. It knows your prices, sizes, menu and opening hours, takes orders and bookings, and hands the chat to you when a person is needed.',
  ['Trained on your own prices, products and FAQs', 'Takes orders, bookings and leads and saves them to a sheet', 'Hands over to you for anything sensitive', 'Monthly report of what customers asked'], 'Package from ৳3,499, first month of AI plan included'),
 ('automation', 'Business automation', '1–3 days', 'w-restaurant', 'Routine work that runs itself.',
  'We connect the tools you already use, such as WhatsApp, Google Sheets, Facebook and your website, so orders, confirmations, reminders and reports happen without anyone copying and pasting.',
  ['New orders and leads saved automatically', 'WhatsApp confirmations and reminders sent for you', 'Daily or weekly summary of sales and bookings', 'Your team notified the moment something needs them'], 'From ৳1,499 per workflow'),
 ('websites', 'Websites', '2–5 days', 'w-clinic', 'A website that brings you customers.',
  'Fast, mobile-first websites that make your business look credible and make it easy to call, message, book or order. Built for phones first, because that is where your customers are.',
  ['Designed for phones first, loads fast on mobile data', 'Online booking, ordering or a full online store if you need it', 'WhatsApp, call and direction buttons, Google Maps and hours', 'Hosting for 12 months included'], 'From ৳5,499 · booking site ৳8,499 · online store ৳9,999'),
 ('tools', 'Custom tools', 'From 5 days', 'w-gym', 'Simple software built around how you work.',
  'Member systems, booking calendars, order trackers, stock dashboards and student portals. Built for the way your team already works, and simple enough that nobody needs training.',
  ['Designed around your exact workflow', 'Works on phone and laptop, no app store needed', 'Payment links such as bKash where needed', 'Grows with you as you add branches or staff'], 'Fixed quote after your free demo'),
 ('content', 'Videos & ads', 'First videos in 72 hours', 'w-salon', 'New customers finding you every month.',
  'Short videos that show your products and your place, plus Facebook and Instagram ads that put them in front of new customers. Planned, filmed, edited and reported on every month.',
  ['8 videos a month, scripted, filmed and edited', 'Facebook and Instagram ads run and tested every week', 'Filmed at your business in Narayanganj or Dhaka', 'Monthly report: what you spent and what it brought in'], 'Videos ৳11,999/mo · ads ৳5,999/mo · both ৳10,499/mo'),
]
body = '<section class="wrap sec">' + head2('What we do', 'Five services.<br>One goal: less busywork.', 'Start with the one that hurts most. Each service works on its own, and they work even better together.')
body += '<div class="g3 stg-src">' + ''.join(
    f'<a href="#{i}" class="pc card rv" style="text-decoration:none;color:#0B1B33"><span class="tag">{t}</span><h3 class="h3" style="margin-top:18px">{n}</h3><p class="p">{h}</p><span class="lbl" style="display:block;margin-top:18px">Learn more →</span></a>'
    for i, n, t, img, h, p, ul, pr in SERV) + '</div></section>'
body += '<section class="bg-w sec"><div class="wrap">'
for k, (i, n, t, img, h, p, ul, pr) in enumerate(SERV):
    txt = f'<div class="rv" id="{i}" style="scroll-margin-top:100px"><span class="tag">{t}</span><h2 class="h2" style="margin-top:16px">{h}</h2><p class="p" style="font-size:17px">{p}</p>{chk(ul)}<div style="margin-top:24px;font-weight:700;font-size:15px">{pr}</div><div class="ctas" style="margin-top:22px"><a class="btno" href="{L("contact/")}">Get a free demo of this <span class="arr">→</span></a></div></div>'
    im = shot(img, n + ' example')
    body += '<div class="split">' + (txt + im if k % 2 == 0 else im + txt) + '</div>'
body += '</div></section>'
body += ('<section class="wrap sec">' + head2('Honest advice', 'If a free tool can do it,<br>we will tell you.', 'Some jobs don’t need us. If a free or low-cost AI tool can solve your problem, we will say so on the free call and show you how to use it. We get involved when you need things connected, reliable and looked after.')
         + '<div class="g3">' + ''.join(f'<div class="pc card rv"><h3 class="h3">{a}</h3><p class="p">{b}</p></div>' for a, b in [
             ('Connected', 'Your WhatsApp, bookings, sheets and website talk to each other, so nothing is copied by hand.'),
             ('Reliable', 'We test every flow with real messages before launch, and fix anything free for 90 days.'),
             ('Looked after', 'A real person on WhatsApp when something needs changing, not a ticket queue.')]) + '</div></section>')
body += compare() + includes() + stack() + band()
page('services/', 'Services', 'AI agents, automation, websites, custom tools and short-form content for growing businesses. Free working demo within 24 hours.',
     hero('Services', '', 'Systems that do', 'the busywork for you', 'AI agents, automations, websites, custom tools and content. Built around how your business already works, and live in days.'), body)

# ---------------- WORK ----------------
DEMOS = [
 ('Restaurants', 'Table QR ordering and kitchen screen', 'w-restaurant', 'Guests order from the QR on their table and call a waiter with one tap. Late orders turn red on the kitchen screen, and unhappy guests reach the manager before they post a review.',
  ['QR ordering with table number', 'One-tap waiter, water and bill requests', 'Kitchen board with late-order alerts', 'Private feedback before Google reviews'], [('The Dining Lounge', '/demo/dining-lounge/?table=5#/menu'), ('SMAK', '/demo/smak/')]),
 ('Gyms', 'Gym membership system', 'w-gym', 'Members join and renew with bKash, and a WhatsApp reminder goes out before every plan ends. The owner sees who paid, who is due and who came in today.',
  ['Join and renew online with bKash', 'Automatic WhatsApp fee reminders', 'Front-desk check-in that flags unpaid members', 'Live crowd meter and cardio slot booking'], [('GYM 71', '/demo/gym71/'), ('The Cross Fit', '/demo/crossfit-ng/'), ('Power House Gym', '/demo/powerhouse/'), ('Sohana Femme', '/demo/sohana-femme/'), ('Fitness Club', '/demo/fitness-club/')]),
 ('Beauty parlours', 'Parlour booking system', 'w-salon', 'Clients book online, choose their beautician and get a WhatsApp reminder the day before. Brides check free dates, pick their look and hold the date with a bKash deposit.',
  ['Online booking with live free times', 'Choose a senior artist or anyone free', 'Bridal date calendar with bKash deposit', 'Laser and facial session tracking'], [('Prianka Beauty Parlor', '/demo/prianka/'), ('The Beauty World', '/demo/beauty-world/'), ("Munni's Bridal", '/demo/munnis-bridal/'), ('Beauty Bar', '/demo/beauty-bar/')]),
 ('Clinics', 'Clinic website and booking', 'w-clinic', 'Patients book a dentist online, get reminders and see prices and doctors. The clinic sees every appointment in one place, with no missed calls.',
  ['Online appointment booking', 'Doctor profiles, services and prices', 'Reminders before every visit', 'Bangla and English'], [('Smile Zone Dental', '/demo/smile-zone/'), ("Dr. Xenith's Dent", '/demo/xenith/')]),
 ('Coaching centres', 'Student and parent system', 'w-coaching', 'Teachers mark attendance in 10 seconds and parents of absent students get an SMS. Test marks, ranks and fee status reach every parent, who can pay with bKash.',
  ['Attendance SMS to parents', 'Test results with rank and a progress chart', 'Fee reminders and bKash payment', 'Certificate verification for training centres'], [('Prism Science Academy', '/demo/prism/'), ('Ambition Academy', '/demo/ambition/'), ('Infinity Coaching', '/demo/infinity/'), ('Nydasa Computer Academy', '/demo/nydasa/'), ('Commerce Coaching', '/demo/commerce-coaching/')]),
]
body = '<section class="wrap sec">' + head2('Systems for local businesses', 'Not mock-ups.<br>Working systems.', 'Each demo was built around what that business’s own customers ask for. Open one on your phone: every button works.')
for k, (ind, t, img, p, ul, links) in enumerate(DEMOS):
    txt = (f'<div class="rv"><span class="tag">{ind}</span><h2 class="h2" style="margin-top:16px;font-size:clamp(26px,3vw,38px)">{t}</h2><p class="p" style="font-size:17px">{p}</p>{chk(ul)}'
           '<div class="lbl" style="margin-top:26px">Open a demo</div><div class="links">' + ''.join(f'<a href="{u}" target="_blank" rel="noopener">{n} ↗</a>' for n, u in links) + '</div></div>')
    im = shot(img, t)
    body += f'<div class="split" style="margin-top:{96 if k == 0 else 110}px">' + (txt + im if k % 2 == 0 else im + txt) + '</div>'
body += ('<p class="p rv" style="margin-top:72px;font-size:14px;color:#5B6478">These are free sample demos we built for each business to show what is possible. Prices and data are samples, and these are not the businesses’ official websites.</p></section>')
body += stats('By the numbers', 'What a week of demos<br>looks like.', [('25', '+', 'working demos built for named local businesses'), ('24', ' h', 'to build each free demo'), ('5', '', 'industries: food, fitness, beauty, health, education'), ('3', '', 'languages in every system: Bangla, English and Hindi')])
body += ('<section class="wrap sec">' + head2('How a demo is made', 'Built around their<br>customers, not a template.', 'Every demo starts from what that business’s own customers ask for, found on their page, reviews and menu.') + '<div class="g3">' + ''.join(
    f'<div class="pc card rv"><div class="num">{n}</div><h3 class="h3" style="margin-top:10px">{t}</h3><p class="p">{d}</p></div>' for n, t, d in [
        ('01', 'Study the business', 'We read their page, reviews and comments to find the questions and jobs that eat their day.'),
        ('02', 'Build the system', 'Real screens with their name, prices and services: ordering, booking, reminders or a dashboard.'),
        ('03', 'Send a working link', 'The owner opens it on their phone and taps through it. No slides and no mock-ups.')]) + '</div></section>')
body += band('Want one built for your business?', 'We build a free working demo in 24 hours. You only pay if you want it.')
page('work/', 'Our work', 'Working demos for restaurants, gyms, parlours, clinics and coaching centres. Open any one on your phone.',
     hero('Our work', '', 'Working demos.', 'Try any one', 'Systems we built for restaurants, gyms, parlours, clinics and coaching centres in Narayanganj. Not screenshots: open them and tap around.'), body)

# ---------------- USE CASES ----------------
UC = [
 ('shops', 'Online shops', 'w-insights', ['Answering the same price and size questions all day', 'Copying orders into a notebook or spreadsheet', 'Losing customers who message late at night'],
  ['Questions answered and orders taken around the clock', 'Every order saved to your sheet automatically', 'Customers receive an instant confirmation'], 'AI Agent for Your Inbox', 'AI agent'),
 ('restaurants', 'Restaurants & cafés', 'w-restaurant', ['Menu and price questions flood your inbox', 'Table bookings taken over the phone', 'Guests wait to order and to pay'],
  ['Your AI agent shares the menu and takes bookings', 'Reservations confirmed automatically', 'QR ordering at the table, straight to the kitchen screen'], 'Take Bookings Online', 'The Dining Lounge'),
 ('clinics', 'Clinics & salons', 'w-clinic', ['Reception tied up on the phone all day', 'Clients forget their appointments', 'Bookings written on paper'],
  ['Clients book online or through chat', 'Automatic reminders before every visit', 'Every booking in one simple dashboard'], 'Take Bookings Online', 'Smile Zone Dental'),
 ('gyms', 'Gyms & fitness', 'w-gym', ['Chasing members for monthly fees', 'No idea who is due or who stopped coming', 'Front desk checks names in a register'],
  ['Members renew online with bKash', 'WhatsApp reminders before every plan ends', 'Check-in that flags unpaid members instantly'], 'Run Everything Online', 'GYM 71'),
 ('coaching', 'Coaching & courses', 'w-coaching', ['Admission questions answered one by one', 'Attendance and fees tracked by hand', 'Parents call to ask about results'],
  ['Questions answered and sign-ups collected instantly', 'Attendance SMS to parents in seconds', 'Results, ranks and fee status sent to every parent'], 'Run Everything Online', 'Prism Science Academy'),
]
body = '<section class="wrap sec">' + head2('Use cases', 'Pick your business.<br>See what changes.', 'The same problems come up in every industry: repeated questions, manual bookings and missed messages. Here is what we fix for each.')
body += '<div class="links rv" style="margin-top:28px">' + ''.join(f'<a href="#{i}">{n}</a>' for i, n, *_ in UC) + '</div>'
for k, (i, n, img, bef, aft, pkg, demo) in enumerate(UC):
    rows = ''.join(f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div style="background:#F7F6F3;border:1px solid #EEECE7;border-radius:14px;padding:16px 18px;color:#5B6478;font-size:15px;line-height:1.5">{b}</div><div style="background:#F3F4F7;border:1px solid #D3DAE8;border-radius:14px;padding:16px 18px;color:#0B1B33;font-weight:500;font-size:15px;line-height:1.5">{a}</div></div>' for b, a in zip(bef, aft))
    txt = (f'<div class="rv" id="{i}" style="scroll-margin-top:100px"><span class="tag">{n}</span><h2 class="h2" style="margin-top:16px;font-size:clamp(26px,3vw,38px)">{n}</h2>'
           '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px"><span class="lbl">The usual way</span><span class="lbl">With ScaleItUp</span></div>'
           f'<div style="display:flex;flex-direction:column;gap:10px;margin-top:10px">{rows}</div>'
           f'<p class="p" style="margin-top:22px"><strong style="color:#0B1B33">Best fit:</strong> <a href="{L("pricing/")}" style="color:#0B1B33;font-weight:600">{pkg}</a>. <a href="{L("work/")}" style="color:#0B1B33;font-weight:600">See the {demo} demo →</a></p></div>')
    im = shot(img, n)
    body += f'<div class="split" style="margin-top:{96 if k == 0 else 110}px">' + (txt + im if k % 2 == 0 else im + txt) + '</div>'
body += '</section>'
MORE = [('Facebook page sellers', 'Order taking in chat, stock questions answered and every order saved to a sheet.'),
        ('Real estate & property', 'Listings site, enquiry follow-ups on WhatsApp and viewing bookings.'),
        ('Travel agencies', 'Package enquiries answered instantly, document checklists and payment reminders.'),
        ('Pharmacies', 'Medicine availability questions answered and refill reminders sent for regular customers.'),
        ('Showrooms & retail', 'Product catalogue online, price questions answered and showroom visits booked.'),
        ('Repair & home services', 'Job requests collected, technicians notified and customers updated automatically.'),
        ('Event & wedding planners', 'Date availability, package details and deposits handled without endless calls.'),
        ('Schools & training', 'Admissions, notices, results and fee reminders for parents in one place.')]
body += ('<section class="bg-w sec"><div class="wrap">' + head2('More businesses', 'Not on the list?<br>We probably fit.', 'If your business answers the same questions, takes bookings or tracks orders by hand, the same systems apply.')
         + '<div class="g4">' + ''.join(f'<div class="pc card rv"><h3 class="h3">{a}</h3><p class="p" style="font-size:15px">{b}</p></div>' for a, b in MORE) + '</div></div></section>')
body += band('Don’t see your business?', 'Tell us what eats your day. If we can fix it, you get a free demo in 24 hours. If we can’t, we will say so.')
page('use-cases/', 'Use cases', 'How shops, restaurants, clinics, salons, gyms and coaching centres use AI agents, automation and websites.',
     hero('Use cases', '', 'Made for how your', 'business actually works', 'Shops, restaurants, clinics, salons, gyms and coaching centres. See the before and after for yours.'), body)

# ---------------- PROCESS ----------------
ST = [
 ('01', 'Free call', 'Today', 'A 15-minute chat on WhatsApp or phone.', ['Tell us what slows you down', 'Share your page or website, if you have one'], ['Ask the right questions', 'Tell you honestly if a free tool can do it'], 'A clear idea of what to build'),
 ('02', 'Free demo', 'Within 24 hours', 'A working version built for your business.', ['Watch a short demo video', 'Tell us what to change'], ['Build a working demo with your name, prices and products', 'Record a short walkthrough'], 'A demo you can open and try, free'),
 ('03', 'Build', '1–5 days', 'The full version, built and tested.', ['Approve the demo and pay 50%', 'Send logins and content we need'], ['Build, connect and test everything with real messages', 'Show you the finished system before launch'], 'A fixed quote in writing before we start'),
 ('04', 'Launch', 'Day of launch', 'Live, with your team trained.', ['Pay the remaining 50%', 'Join a short training call'], ['Go live and watch the first real orders', 'Train your team on WhatsApp or in person'], 'All accounts, files and logins handed to you'),
 ('05', 'Support', '90 days included', 'We stay with you after launch.', ['Message us when anything needs changing'], ['Fix anything that breaks, free for 90 days', 'Suggest small improvements as you grow'], 'Optional monthly care after 90 days'),
]
body = '<section class="wrap sec">' + head2('How it works', 'Five steps.<br>No surprises.', 'You see a working version before you pay anything, and every price is fixed in writing before we start.')
body += '<div class="tl">' + ''.join(
    f'<div class="tl-i rv"><div class="tl-n">{n}</div><div class="tl-c card"><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><h3 class="h3">{t}</h3><span class="tag">{w}</span></div><p class="p">{d}</p>'
    f'<div class="cols"><div><div class="lbl">You</div>{chk(you)}</div><div><div class="lbl">We</div>{chk(we)}</div><div><div class="lbl">You get</div><p class="p" style="font-weight:600;color:#0B1B33">{g}</p></div></div></div></div>'
    for n, t, w, d, you, we, g in ST) + '</div></section>'
body += stats('At a glance', 'Fast, and you always<br>know what is next.', [('15', ' min', 'first call on WhatsApp or phone'), ('24', ' h', 'until your free working demo'), ('5', ' days', 'or less to build most projects'), ('90', ' days', 'of free fixes after launch')])
body += ('<section class="wrap sec"><div class="split" style="align-items:start">' + head2('What we need from you', 'A little of your time.<br>We handle the rest.', 'Most owners spend under two hours in total on a project. Here is everything we will ask for.')
         + '<div class="pc card rv">' + chk(['A 15-minute call about what slows you down', 'Your prices, menu, services or product list, in any format', 'Your logo and a few photos, if you have them', 'Access to the page, WhatsApp or accounts we connect', 'Feedback on the demo, in plain words', 'A short training call at launch for you and your team']) + '</div></div></section>')
body += ('<section class="bg-d sec"><div class="wrap">' + head2('Our promises', 'What you can count on.') + '<div class="g4">' + ''.join(
    f'<div class="pcd rv"><h3 class="h3">{a}</h3><p class="p">{b}</p></div>' for a, b in [
        ('Demo before payment', 'Nothing to pay until you have seen your system working.'), ('Fixed prices', 'One written quote. Anything extra is priced before we do it.'),
        ('You own everything', 'Accounts, files and logins are yours at the end.'), ('90 days of fixes', 'Anything that breaks after launch is fixed free.')]) + '</div></div></section>')
body += band()
page('process/', 'Process', 'From free call to launch in days: free demo in 24 hours, fixed quote, 50/50 payment and 90 days of free fixes.',
     hero('Process', '', 'From first message', 'to live in days', 'A free demo within 24 hours, a fixed price in writing, and a launch your team is ready for.'), body)

# ---------------- PRICING ----------------
# Source: last live pricing (assets/v5/pricing.js?v=13). f = founding (until 31 Dec 2026), r = standard. Regions: bd ৳, in ₹, us $.
def pr(f, r=None):
    r = r or f
    return (f'<span class="pr" data-f="{f[0]},{f[1]},{f[2]}" data-r="{r[0]},{r[1]},{r[2]}">৳{f[0]:,}</span>')
PK = [
 ('AI Agent for Your Inbox', (3499, 5499, 179), (4999, 7999, 249), 'Every message answered, day and night.', 'Busy inboxes, any business',
  ['AI agent on WhatsApp, Messenger, Instagram or your site', 'Trained on your prices, services and policies', 'Hot leads sent to you, every enquiry saved to a sheet', 'First month of AI plan included'], 2, False),
 ('Launch Your Website', (5499, 9999, 279), (7999, 14999, 399), 'A professional home for your brand, live in days.', 'Startups and new brands',
  ['Custom website up to 5 pages, on your own domain', 'Google Maps, WhatsApp and contact form connected', 'Basic SEO and fast loading on phones', '2 automations, such as enquiries to WhatsApp and a sheet', '12 months of hosting and first month of Care'], 0, False),
 ('Take Bookings Online', (8499, 14999, 419), (11999, 21999, 599), 'Your website books appointments and takes orders for you.', 'Clinics, salons, gyms, restaurants, studios',
  ['Website with online booking, ordering or appointments', 'Staff dashboard, and a QR menu if you need one', '3 automations: confirmations, reminders and daily reports', 'First 2 months of Care included'], 0, False),
 ('Run Everything Online', (12499, 22999, 629), (17999, 32999, 899), 'Website, bookings or store, AI agent and automations, all connected.', 'Growing businesses that want one connected system',
  ['Booking website or online store with your first 50 products', 'AI agent on every channel, taking bookings or orders', '5 automations built around how you work', 'First 3 months of AI plan included', 'Priority support from the people who built it'], 4, True),
]
AIP = (2499, 3999, 99)
SINGLE = [('Single automation', (1499, 2499, 79), 'per workflow', 'One automated task, such as leads to a sheet, reminders or reports', False),
          ('AI agent', (2999, 4999, 179), 'setup', 'Answers customers on WhatsApp, Messenger, Instagram or your site', True),
          ('Website, build only', (5999, 9999, 299), 'one-time', 'Up to 5 pages on your domain, hosting for 12 months', False),
          ('Booking website, build only', (6999, 11999, 349), 'one-time', 'Online booking or ordering, hosting for 12 months', False),
          ('Online store, build only', (9999, 17999, 499), 'one-time', 'bKash and cash on delivery, hosting for 12 months. You add the products', False),
          ('Custom tool', None, 'fixed quote', 'Member systems, portals, dashboards and trackers, quoted after your free demo', False)]
MONTHLY = [('Care', (699, 1199, 39), 'Updates, fixes and WhatsApp support after launch'),
           ('AI plan', AIP, 'Keeps your AI agent running and improving. Needed with an AI agent'),
           ('Facebook and Instagram ads', (5999, 9999, 299), 'We plan, run, test and report on your ads every week. Ad spend paid separately, directly to Meta'),
           ('Short-form videos', (11999, 19999, 499), '8 videos a month, scripted, filmed and edited')]
def pk_card(n, f, r, tag, best, ul, after, hl):
    return (f'<div class="{"pcd" if hl else "pc"} card rv" style="display:flex;flex-direction:column">' + ('<span class="rec">Most complete</span>' if hl else '') +
            f'<h3 class="h3">{n}</h3><p class="p" style="font-size:15px">{tag}</p><div class="lbl" style="margin-top:14px">Best for: {best}</div>'
            f'<div class="price">{pr(f, r)}<small> one-time</small></div>'
            + (f'<div class="pnote">Then AI plan {pr(AIP)}/month from month {after}</div>' if after else '<div class="pnote fnote">Founding rate, locked for 12 months</div>')
            + chk(ul) + f'<div style="flex:1"></div><a class="{"btnl" if hl else "btno"}" href="{L("contact/")}" style="margin-top:26px;justify-content:center">Get a free demo</a></div>')
grow = ('<div class="pcd card rv grow"><div><span class="tag">Monthly</span><h3 class="h3" style="margin-top:16px">Grow Every Month</h3><p class="p">New people finding you, every month. A great website does nothing if nobody sees it.</p>'
        f'<div class="price">{pr((10499, 17499, 449), (14999, 24999, 649))}<small> /month</small></div><div class="pnote fnote">Founding rate for your first 3 months</div></div>'
        + chk(['Facebook and Instagram ads, run and tested every week', '8 short videos a month, 2 a week, scripted and edited', 'Monthly report: what you spent and what it brought in', 'Ad spend paid separately, directly to Meta']) + '</div>')
def row(n, p, unit, note, plus=False):
    price = (pr(p) + f' <i>{unit}</i>') if p else f'<i>{unit}</i>'
    return f'<div class="prow rv"><div><b>{n}</b><span>{note}</span></div><div class="rp">{price}' + (f'<small>plus AI plan {pr(AIP)}/month</small>' if plus else '') + '</div></div>'
body = ('<section class="wrap sec">' + head2('Packages', 'Pick the package<br>that fits.', 'Founding prices until 31 December, locked for 12 months from your first payment. Every package starts with a free working demo.')
        + '<div class="g4">' + ''.join(pk_card(*x) for x in PK) + '</div>' + grow
        + '<p class="p rv" id="region-note" style="margin-top:28px;font-size:15px">Prices in Bangladeshi taka. Outside Bangladesh? Prices show in your currency and are confirmed in writing after your free demo.</p></section>')
Y, N = '<i class="y" role="img" aria-label="Included"></i>', '<i class="n" role="img" aria-label="Not included"></i>'
MX = [('AI agent on WhatsApp, Messenger, Instagram or site', [Y, N, N, Y]),
      ('Website on your own domain', [N, Y, Y, Y]),
      ('Online booking or ordering', [N, N, Y, Y]),
      ('Online store option', [N, N, N, Y]),
      ('Automations included', ['<b>Leads to a sheet</b>', '<b>2</b>', '<b>3</b>', '<b>5</b>']),
      ('Included after launch', ['<b>1 month AI plan</b>', '<b>1 month Care</b>', '<b>2 months Care</b>', '<b>3 months AI plan</b>']),
      ('Priority support', [N, N, N, Y]),
      ('Free demo first + 90 days of fixes', [Y, Y, Y, Y])]
PCOLS = ['AI Agent', 'Website', 'Bookings', 'Everything']
body += ('<section class="bg-d sec fx-dark"><div class="wrap">' + head2('Compare packages', 'Everything side by side.', 'Not sure which one fits? Tell us what slows you down and we will recommend one on the free call.')
         + '<div class="cmp cmp-p"><div class="cmp-r cmp-h"><div></div>' + ''.join(f'<div{" class=\"me\"" if j == 3 else ""}>{c}</div>' for j, c in enumerate(PCOLS)) + '</div>'
         + ''.join(f'<div class="cmp-r fx3" style="--i:{k}"><div class="cmp-l">{t}</div>' + ''.join(f'<div{" class=\"me\"" if j == 3 else ""} data-c="{PCOLS[j]}">{v}</div>' for j, v in enumerate(vals)) + '</div>' for k, (t, vals) in enumerate(MX))
         + '<div class="cmp-r cmp-pr"><div class="cmp-l">Founding price</div>' + ''.join(f'<div{" class=\"me\"" if j == 3 else ""} data-c="{PCOLS[j]}"><b>{pr(x[1], x[2])}</b></div>' for j, x in enumerate(PK)) + '</div></div></div></section>')
body += ('<section class="bg-w sec"><div class="wrap">' + head2('Individual services', 'Need just one thing?', 'One fixed price for each. Build-only items do not include the automations and alerts that come with a package.')
         + '<div class="plist"><div class="gh">One-time</div>' + ''.join(row(n, p, u, no, pl) for n, p, u, no, pl in SINGLE)
         + '<div class="gh">Monthly</div>' + ''.join(row(n, p, '/month', no) for n, p, no in MONTHLY) + '</div></div></section>')
body += ('<section class="wrap sec"><div class="split" style="align-items:start">' +
         head2('How payment works', 'Nothing to pay<br>until you say yes.', 'The demo is free. You pay half only after you have seen your demo and decided to go ahead, and the rest at launch.') +
         '<div style="display:flex;flex-direction:column;gap:20px">' + ''.join(f'<div class="pc card rv"><div class="num">{n}</div><h3 class="h3" style="margin-top:10px">{t}</h3><p class="p">{d}</p></div>' for n, t, d in [
             ('01', 'See it working', 'Within 24 hours you get a working demo built for your business. Free.'), ('02', 'Pay 50% to start', 'Like it? Pay half and we connect everything and launch in 2 to 5 days.'),
             ('03', 'Pay 50% at launch', 'Then 90 days of free fixes and a real person on WhatsApp.')]) + '</div></div>'
         + '<div class="faq-cat rv" style="margin-top:96px"><div class="eyb">Pricing questions</div>' + faq_items([
             ('Are these prices final?', 'Yes. Each service has one fixed price, and you get a written quote before we start. If your project needs something extra, we tell you the price before any work begins.'),
             ('What do I pay before seeing anything?', 'Nothing. The demo is free. You pay half only after you have seen your demo and decided to go ahead.'),
             ('What are the monthly fees for?', 'The AI plan keeps your AI agent running, covers its usage and improves it over time. Care covers updates, fixes and WhatsApp support after your first 90 days. Websites include 12 months of hosting.'),
             ('Which currency will I pay in?', 'Prices show in Bangladeshi taka in Bangladesh, Indian rupees in India and US dollars everywhere else. Your final price is confirmed in writing after your free demo.'),
             ('How can I pay?', 'bKash, bank transfer or cash in Bangladesh. Bank transfer or card abroad. Half to start, the rest at launch.'),
             ('Is there a contract or lock-in?', 'No long contracts. One-time projects end at launch, and monthly plans can be cancelled at the end of any month.'),
             ('What happens after 31 December?', 'Founding rates end and standard rates apply to new clients. If you start before then, your founding price stays locked for 12 months.')]) + '</div></section>')
body += band()
body += r"""<script>(function(){var n="";try{n=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var t=/^Asia\/(Dhaka|Dacca)$/.test(n)?0:/^Asia\/(Kolkata|Calcutta)$/.test(n)?1:2,m=location.search.match(/[?&]region=(bd|in|intl)\b/);if(m)t={bd:0,'in':1,intl:2}[m[1]];
var late=Date.now()>=Date.parse("2027-01-01T00:00:00+06:00");
function f(v){return t===0?"৳"+v.toLocaleString("en-US"):t===1?"₹"+v.toLocaleString("en-IN"):"$"+v.toLocaleString("en-US")}
document.querySelectorAll(".pr").forEach(function(e){var a=e.getAttribute(late?"data-r":"data-f").split(",").map(Number);e.textContent=f(a[t])});
if(late)document.querySelectorAll(".fnote").forEach(function(e){e.style.display="none"});
var r=document.getElementById("region-note");if(r&&t===1)r.textContent="Prices in Indian rupees, confirmed in writing after your free demo. We work remotely on WhatsApp and video calls.";
if(r&&t===2)r.textContent="Prices in US dollars, confirmed in writing after your free demo. We work remotely across time zones. No hourly billing.";})();</script>"""
page('pricing/', 'Pricing', 'Fixed founding prices for AI agents, websites, booking systems, online stores, automation, ads and videos. Free demo first.',
     hero('Pricing', '', 'Clear, fixed pricing.', 'No surprises', 'Every project starts with a free working demo. You decide after you have seen it, with nothing to pay until you say yes.'), body)

# ---------------- ABOUT ----------------
TEAM = [('FB', 'Faisal Biswas', 'Founder', 'Leads strategy, research and how every system is designed.'),
        ('MD', 'Mahir Daiyan', 'Co-Founder', 'Builds and runs the systems behind every project.'),
        ('SH', 'Safwat Hussain', 'Director, Business Development', 'Meets business owners and finds where we can help.'),
        ('RS', 'Raj Saha', 'Director, Business Development', 'Meets business owners and finds where we can help.'),
        ('NU', 'Nizam Uddin', 'Client Partner', 'Your first point of contact from the free call to launch.'),
        ('JF', 'Jannatul Ferdouse', 'Client Partner', 'Looks after clients, including those outside Bangladesh.')]
body = ('<section class="wrap sec"><div class="split" style="align-items:start">' + head2('Our story', 'A young studio with<br>one simple idea.') +
        '<div class="rv"><p class="p" style="font-size:18px;margin-top:0">Small businesses lose hours every day to the same questions, the same bookings and the same copy-paste. Big companies solved this years ago with systems. Most local businesses never got the chance.</p>'
        '<p class="p" style="font-size:18px">ScaleItUp started in Narayanganj to change that. We build the systems larger companies rely on, at a price that makes sense for a growing business, and we show them working before anyone pays.</p>'
        '<p class="p" style="font-size:18px">We are new, and we say so. That is why every project starts with a free demo instead of a promise.</p></div></div></section>')
body += ('<section class="bg-w sec"><div class="wrap">' + head2('The team', 'The people you will<br>actually talk to.', 'No account managers in between. You talk directly to the people building your project.')
         + '<div class="team">' + ''.join(f'<div class="pc card rv"><div class="av">{i}</div><h3 class="h3" style="margin-top:20px">{n}</h3><div style="font-size:14px;font-weight:600;color:#7C879C;margin-top:4px">{t}</div><p class="p" style="font-size:15px">{d}</p></div>' for i, n, t, d in TEAM) + '</div></div></section>')
body += stats('ScaleItUp today', 'Small team.<br>Real output.', [('6', '', 'people, all reachable on WhatsApp'), ('25', '+', 'working demos built for local businesses'), ('5', '', 'industries we already know well'), ('24', ' h', 'from first call to your free demo')])
body += ('<section class="wrap sec">' + head2('How we work', 'What we believe.') + '<div class="g4">' + ''.join(f'<div class="pc card rv"><h3 class="h3">{a}</h3><p class="p">{b}</p></div>' for a, b in [
    ('Show, don’t promise', 'A working demo beats any sales pitch.'), ('Honest advice', 'If a free tool can do it, we tell you.'), ('Fast, not rushed', 'Live in days, tested with real messages first.'), ('Yours to keep', 'Every account, file and login is handed to you.')]) + '</div></section>')
body += ('<section class="bg-w sec"><div class="wrap"><div class="split" style="align-items:start">' + head2('Straight talk', 'What we are not.', 'Being clear about this saves everyone time.')
         + '<div class="g2">' + ''.join(f'<div class="pc card rv"><h3 class="h3">{a}</h3><p class="p" style="font-size:15px">{b}</p></div>' for a, b in [
             ('Not a big agency', 'No account managers, no layers. You talk to the people who build your system.'),
             ('Not hourly billing', 'Every project has one fixed price, agreed in writing before we start.'),
             ('Not long contracts', 'Monthly plans can be cancelled at the end of any month.'),
             ('Not overpromising', 'We don’t promise sales figures. We promise systems that work as agreed.')]) + '</div></div></div></section>')
body += ('<section class="wrap sec"><div class="split" style="align-items:start">' + head2('Where we are', 'Narayanganj based.<br>Working everywhere.', 'We meet clients in person in Narayanganj and Dhaka, and work remotely with businesses in other cities and countries over WhatsApp, email and video calls.')
         + '<div class="pc card rv"><div class="lbl">Studio</div><p class="p" style="font-size:18px;margin-top:8px;color:#0B1B33;font-weight:600">Narayanganj, Bangladesh</p><div class="lbl" style="margin-top:22px">Reach us</div><p class="p" style="margin-top:8px">WhatsApp or call +880 1863-615267<br>contact@scaleitupbd.com</p><div class="lbl" style="margin-top:22px">Languages</div><p class="p" style="margin-top:8px">Bangla, English and Hindi</p></div></div></section>')
body += band('Let’s build something that saves you hours.', 'Tell us about your business. Your free demo is ready within 24 hours.')
page('about/', 'About', 'ScaleItUp is a young studio in Narayanganj, Bangladesh, building AI agents, automation and websites for growing businesses.',
     hero('About', '', 'We build what your', 'business runs on', 'A young studio from Narayanganj, Bangladesh, working with growing businesses at home and abroad.'), body)

# ---------------- FAQ ----------------
CATS = [
 ('General', [('You’re a new studio. Why should I trust you?', 'You don’t have to take our word for it. We build a free working demo for your business first, and you only pay if you want the full version.'),
              ('Who do you work with?', 'Growing businesses such as shops, restaurants, clinics, salons, gyms and coaching centres, in Bangladesh and abroad.'),
              ('Will this increase my sales?', 'We don’t promise sales figures. We promise systems that work as agreed: faster replies, fewer missed messages and less manual work. Those usually help a business grow, but results depend on many factors.'),
              ('Do you work with clients outside Bangladesh?', 'Yes. We work remotely over WhatsApp, email and video calls, and quote in USD after your free demo.')]),
 ('Pricing & payment', [('How much does a project cost?', f'Founding packages: AI agent ৳3,499, website ৳5,499, online bookings ৳8,499 and everything connected ৳12,499. Single services start at ৳1,499, and monthly plans at ৳699. <a href="{L("pricing/")}" style="color:#0B1B33;font-weight:600">See full pricing →</a>'),
              ('What do I pay before seeing anything?', 'Nothing. The demo is free. You pay 50% after you approve it and 50% at launch.'),
              ('How can I pay?', 'bKash, bank transfer or cash in Bangladesh. Card or bank transfer for clients abroad.'),
              ('Are there monthly fees?', 'Only if you need them. AI agents need the AI plan (৳2,499/month) after the included months. Care is ৳699/month after your first 90 days. Websites include 12 months of hosting.')]),
 ('Process & timing', [('How long does it take?', 'You get a free demo within 24 hours. Most AI agents and automations go live in 1–3 days, and full websites in 3–5 days.'),
              ('What do you need from me?', 'A short call, your prices or menu, and access to the pages or accounts we connect. We guide you through each step.'),
              ('What happens after launch?', 'Every project includes 90 days of free fixes. After that, you can choose a small monthly plan or manage it yourself.')]),
 ('Ownership & data', [('Who owns the final work?', 'You do. All accounts, files and logins are handed over to you at the end of the project.'),
              ('Is my customer data safe?', f'We only use your data to build and run your system, never share or sell it, and you can ask us to delete it at any time. <a href="{L("privacy/")}" style="color:#0B1B33;font-weight:600">Read our privacy policy →</a>'),
              ('Does the AI agent speak Bangla and Hindi?', 'Yes. It replies in Bangla, English or Hindi, depending on how the customer writes.')]),
 ('AI agents & tech', [('What if the AI agent doesn’t know an answer?', 'It only answers from the information you give it. When it isn’t sure, or a customer asks for a person, it hands the chat to you.'),
              ('Which platforms can it work on?', 'WhatsApp, Facebook Messenger, Instagram and your website.'),
              ('Do my customers need to download an app?', 'No. Everything works in the apps they already use, or in a website that opens on any phone.'),
              ('Can I change my prices or content myself?', 'Yes. We show you how at launch. Or send the change on WhatsApp and we make it for you.'),
              ('Do I need my own domain?', 'If you don’t have one, we help you register it in your name. We tell you the yearly domain fee before you commit.')]),
]
body = '<section class="wrap sec"><div class="split" style="align-items:start;grid-template-columns:minmax(0,1fr) minmax(0,2fr)">' + head2('FAQ', 'Questions,<br>answered plainly.', f'Something else on your mind? <a href="{WA}" target="_blank" rel="noopener" style="color:#0B1B33;font-weight:600">Message us on WhatsApp</a>. We usually reply within an hour.') + '<div>'
body += ''.join(f'<div class="faq-cat rv"><div class="eyb">{c}</div>{faq_items(items)}</div>' for c, items in CATS) + '</div></div></section>' + band()
page('faq/', 'FAQ', 'Answers about pricing, timing, payment, ownership and data for ScaleItUp projects.',
     hero('FAQ', '', 'Questions,', 'answered plainly', 'Everything owners usually ask before working with us. If yours isn’t here, message us.'), body)

# ---------------- CONTACT ----------------
ci = s.index('<section id="contact"'); ce = s.index('</section>', ci) + 10
contact = s[ci:ce].replace('<section id="contact"', '<section id="contact" class="pg-contact"')
body = contact + ('<section class="wrap sec">' + head2('What happens next', 'Three steps to your demo.') + '<div class="g3">' + ''.join(
    f'<div class="pc card rv"><div class="num">{n}</div><h3 class="h3" style="margin-top:10px">{t}</h3><p class="p">{d}</p></div>' for n, t, d in [
        ('01', 'We reply within an hour', 'On WhatsApp, during the day. Messages at night are answered first thing in the morning.'),
        ('02', 'A 15-minute call', 'We ask about your business and what slows you down.'),
        ('03', 'Your demo in 24 hours', 'A short video of a working demo, built for you. Free, no obligation.')]) + '</div></section>')
body += ('<section class="bg-w sec"><div class="wrap"><div class="split" style="align-items:start">' + head2('Before you write', 'Quick answers.', f'Anything else? <a href="{L("faq/")}" style="color:#0B1B33;font-weight:600">See all questions →</a>')
         + '<div class="faq-cat rv">' + faq_items([('Is the demo really free?', 'Yes. No payment and no obligation. You only pay if you decide to go ahead.'),
             ('What should I send you?', 'Your page or website link and one sentence on what slows you down. That is enough to start.'),
             ('Can we meet in person?', 'Yes, in Narayanganj or Dhaka. Everywhere else we use WhatsApp and video calls.')]) + '</div></div></div></section>')
page('contact/', 'Get a free demo', 'Request a free working demo for your business. Reply within an hour on WhatsApp: +880 1863-615267.',
     hero('Contact', '', 'Contact', '', '', ctas=False, sm=True), body)

# ---------------- LEGAL ----------------
PRIV = f'''<section class="wrap sec"><div class="prose rv"><p>Last updated: 13 December 2026.</p>
<h2>What we collect</h2><p>When you request a demo or contact us, we collect what you send: your name, business name, phone number or email, your page or website link and your message. Our website also uses Google Analytics and the Meta Pixel to count visits and see which pages are useful.</p>
<h2>How we use it</h2><p>Only to reply to you, build your demo, deliver your project and improve our website. We never sell or share your information with anyone for their own marketing.</p>
<h2>Your customers’ data</h2><p>When we build a system for you, the data it handles (such as orders and bookings) belongs to you. We access it only to build, run and fix your system, and you can ask us to delete our access at any time.</p>
<h2>Where it is stored</h2><p>Messages arrive on WhatsApp and email. Demo requests are saved in a private Google Sheet that only our team can open.</p>
<h2>Your choices</h2><p>You can ask us to show, correct or delete your information at any time by messaging contact@scaleitupbd.com or WhatsApp +880 1863-615267.</p></div></section>'''
page('privacy/', 'Privacy policy', 'How ScaleItUp collects, uses and protects your information.', hero('Privacy', '', 'Privacy policy', '', 'Plain-language answers about what we collect and why.', ctas=False), PRIV)
TERMS = f'''<section class="wrap sec"><div class="prose rv"><p>Last updated: 13 December 2026. These are the simple terms every ScaleItUp project follows. Your written quote may add details for your project.</p>
<h2>Free demo</h2><p>Demos are free and come with no obligation. A demo uses sample data and is not your finished system.</p>
<h2>Quotes and payment</h2><p>Every project has a fixed written quote. You pay 50% after approving the demo and 50% at launch. Anything outside the quote is priced and agreed before we do it.</p>
<h2>Delivery</h2><p>We give you a target launch date with your quote. Delays caused by missing content or access move the date by the same amount.</p>
<h2>Fixes and support</h2><p>For 90 days after launch we fix anything that does not work as agreed, free. New features are quoted separately. Monthly plans can be cancelled at the end of any month.</p>
<h2>Ownership</h2><p>Once paid in full, the system, files, accounts and logins are yours. We may show a short description of the project in our portfolio unless you ask us not to.</p>
<h2>Third-party services</h2><p>Some systems rely on services such as WhatsApp, Meta, Google or AI providers. Their fees and rules are outside our control, and we tell you about any cost before you commit.</p>
<h2>Contact</h2><p>Questions about these terms: contact@scaleitupbd.com.</p></div></section>'''
page('terms/', 'Terms', 'The simple terms every ScaleItUp project follows.', hero('Terms', '', 'Terms of service', '', 'Simple, fair terms for every project.', ctas=False), TERMS)
page('404/', 'Page not found', 'This page does not exist.', hero('404', '', 'This page took', 'a day off', 'The page you were looking for doesn’t exist. Try one of these instead.', ctas=False),
     '<section class="wrap sec"><div class="links rv">' + ''.join(f'<a href="{L(p)}">{t}</a>' for p, t in [('', 'Home')] + NAV_ITEMS + [('contact/', 'Get a free demo')]) + '</div></section>')

# ---------------- HOME additions ----------------
h = open(HOME, encoding='utf-8').read()
h = re.sub(r'<!--FX1-->.*?<!--/FX1-->', '', h, flags=re.S); h = re.sub(r'<!--FX2-->.*?<!--/FX2-->', '', h, flags=re.S)
h = h.replace('<section id="process"', '<!--FX1-->' + stats('By the numbers', 'Small studio.<br>Real output.', [('25', '+', 'working demos built for named local businesses'), ('24', ' h', 'from first message to your free demo'), ('5', ' days', 'or less to launch most projects'), ('90', ' days', 'of free fixes after every launch')]) + '<!--/FX1--><section id="process"', 1)
h = h.replace('<section id="founding"', '<!--FX2-->' + compare() + '<!--/FX2--><section id="founding"', 1)
open(HOME, 'w', encoding='utf-8').write(h)

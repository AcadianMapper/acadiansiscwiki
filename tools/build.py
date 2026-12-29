"""Rebuild data/data.json from the vote spreadsheets and edition sheets.

    python3 tools/build.py <folder holding the edition files>

Needs openpyxl. To add an edition, see NOTES.md. Every check that fails stops
the build, so data.json is only written when the votes and results agree.
"""
import json, os, re, sys, unicodedata
import openpyxl

B = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'data.json')

# spellings in the edition files that differ from the wiki's
ALIAS={'US Virgin Islands':'U.S. Virgin Islands'}
ROTW='Rest of the World'   # votes in some finals without being a country
ROBOT='Robot jury'          # the same, with a jury set and no televote
def fold(n): return unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode().lower()   # sorts Åland under A
def votes(path):
    ws=openpyxl.load_workbook(path,data_only=True).worksheets[0]
    secs={};cur=None
    for r in ws.iter_rows(values_only=True):
        t=str(r[1] or '')
        m=re.match(r'(JURY|TELEVOTE|COMBINED) ',t)
        if m: cur=secs[m[1]]={'v':[ALIAS.get(c,c) for c in r[3:] if c],'rows':{},'tot':{}};continue
        if not t: continue
        t=ALIAS.get(t,t)
        cur['tot'][t]=int(r[2] or 0)
        cur['rows'][t]={v:int(c) for v,c in zip(cur['v'],r[3:]) if c not in (None,'')}
    return secs
ROW=re.compile(r'\| (\d+) \| ([^|]+) \| (\d+)\*? \| (\d+) \| (\d+) \|')
def table(text): return {ALIAS.get(n.strip(),n.strip()):tuple(map(int,(p,j,t,c))) for p,n,j,t,c in ROW.findall(text)}
def sheet(path):
    """The final's table, and the semi-finals if the sheet has any."""
    text=open(path,encoding='utf-8').read()
    part=dict(re.findall(r'^## (.+?)\n(.*?)(?=^## |\Z)',text,re.S|re.M))
    final=table(next(v for k,v in part.items() if re.match('(Grand )?Final results',k)))
    names=lambda line:[ALIAS.get(x.strip(),x.strip()) for x in line.split(',')]
    semis=[]
    # the draw is either a list under each semi-final or one "Allocation draw" table
    draw=[(n,[names(re.search(k+': (.+)',body)[1]) for k in ('First half','Second half','Also voting')]) for n,body in re.findall(r'\*\*Semi-final (\d+) \(\d+\)\*\*\n(.*?)(?=\n\*\*|\nThis is)',text,re.S)]
    draw+=[(n,[names(x) for x in r]) for n,*r in re.findall(r'^\| Semi-final (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|',part.get('Allocation draw',''),re.M)]
    for n,(*halves,also) in draw:
        res=table(part[f'Semi-final {n} results']);order=sorted(res,key=lambda c:res[c][0])
        voters=len(res)+len(also)
        assert sorted(halves[0]+halves[1])==sorted(res),('draw',n)
        assert all(j+t==c for _,j,t,c in res.values()),('semi totals',n)
        assert sum(r[1] for r in res.values())==sum(r[2] for r in res.values())==58*voters,('semi points',n)
        ranked(res,order)
        run=re.search('Running order: (.+)',part[f'Semi-final {n} results']);run=run and names(run[1])
        assert not run or sorted(run)==sorted(res),('running order',n)
        semis.append(dict(n=int(n),halves=halves,also=also,order=order,jury={c:res[c][1] for c in order},tele={c:res[c][2] for c in order},**(dict(run=run) if run else {})))
    run=re.findall(r'^\d+\. (.+)',part.get('Running order',''),re.M)
    assert not run or sorted(run)==sorted(final),'final running order'
    return final,semis,run
def ranked(res,order):
    """Places must follow total points, then televote points. Only entries without any points may be equal."""
    key=[(res[c][3],res[c][2]) for c in order];nil=key.count((0,0))
    assert key==sorted(key,reverse=True) and len(set(key))==len(key)-max(nil-1,0),'order or tie'
ED=[
 dict(n=1,city='Madrid',host='Spain',status='done',color='#C8102E',ink='#FFF4E0',img='img/madrid.jpg',full=['Estonia','Ghana','Morocco','New Zealand','Senegal','Singapore'],imgcap='Cibeles Palace, Madrid, in the edition’s colours',
  theme=dict(desc='Royal, warm and theatrical.',font='Zodiak',anim='Gold sweep',colors=[['Cream','#FFF4E0'],['Red','#C8102E'],['Gold','#FFC400'],['Orange','#F26B21'],['Night','#2B0A10'],['Wine','#3A1218'],['Rose','#603940'],['Ash','#C6B3A9']]),
  _x='edition-01-grand-final-votes-with-televote.xlsx',_s='edition-01-madrid.md'),
 dict(n=2,city='Rio de Janeiro',host='Brazil',status='done',color='#0074AD',ink='#F0FAFF',img='img/rio.jpg',imgcap='Lightning over the bay, the edition’s background',
  theme=dict(desc='Ocean blue, sunset pink and samba gold.',font='MuseoModerno',anim='Sparkle sweep',colors=[['Foam','#F0FAFF'],['Ocean','#0074AD'],['Pink','#FF5C8F'],['Gold','#FFC83D'],['Sunset','#FF8A5C'],['Deep','#06273C'],['Lagoon','#0C4864'],['Slate','#3C5668'],['Mist','#B7CCD7']]),
  _x='edition-02-grand-final-votes-with-televote-25-countries.xlsx',_s='edition-02-rio.md'),
 dict(n=3,city='Naples',host='Italy',status='done',color='#1F7A4D',ink='#FFF9E5',img='img/naples.jpg',imgcap='The Bay of Naples framed by lemons, the edition’s background',full=['Puerto Rico','Belgium','Jamaica'],
  theme=dict(desc='Lemon yellow, basil green and terracotta under Vesuvius.',font='Young Serif',anim='Teleport movement',colors=[['Cream','#FFF9E5'],['Basil','#1F7A4D'],['Terracotta','#F07A4C'],['Lemon','#FFE14D'],['Sky','#91D4E8'],['Cypress','#11322C'],['Pine','#1D5341'],['Stone','#4B5D53'],['Mist','#C3D0C2']]),
  _x='edition-03-grand-final-votes-with-televote.xlsx',_s='edition-03-naples.md'),
 dict(n=4,city='São Paulo',host='Brazil',status='done',color='#6A1AFF',ink='#F6F0FF',img='img/sao-paulo.jpg',imgcap='Garoa Lights, the edition’s background, inspired by São Paulo’s drizzle',full=['Puerto Rico','Belgium','Jamaica'],
  theme=dict(desc='Ultraviolet, hot pink, electric lime and cyan.',font='Unbounded',anim='Teleport movement',colors=[['Ice','#F6F0FF'],['Ultraviolet','#6A1AFF'],['Pink','#FF4DAC'],['Lime','#D4FF38'],['Cyan','#33E7FF'],['Midnight','#140A33'],['Indigo','#3922A0'],['Night violet','#241650'],['Mist','#CEC5E7']]),
  _x='edition-04-grand-final-votes-with-televote.xlsx',_s='edition-04-sao-paulo.md'),
 dict(n=5,city='Palikir',host='Micronesia',status='done',color='#0C7A80',ink='#F2F7F5',img='img/palikir.jpg',imgcap='Nan Madol by moonlight, the edition’s background',lend={'Micronesia':['United States']},full=['Morocco','New Zealand','Philippines','Switzerland'],
  theme=dict(desc='The ancient stone walls of Nan Madol rising from a moonlit lagoon.',font='Outfit',colors=[['Shell','#F2F7F5'],['Lagoon','#0C7A80'],['Coral','#FF8A70'],['Deep','#062A30']]),
  _x='edition-05-grand-final-votes-with-televote.xlsx',_s='edition-05-palikir.md'),
 dict(n=6,city='Versailles',host='France',status='done',color='#8F1531',ink='#FBF5EA',img='img/versailles.jpg',imgcap='The Palace of Versailles at sunset, the edition’s background',
  full=['Morocco','Belgium','Singapore','Switzerland'],
  # the scoreboard and the votes file differ by 12 for these two; delete this line once the file is corrected
  fix={'France':12,'French Polynesia':-12},
  theme=dict(desc='The palace’s golden roof against a red and gold sunset.',font='Bodoni Moda',anim='Teleport movement',colors=[['Ivory','#FBF5EA'],['Red','#8F1531'],['French blue','#1F4FA3'],['Gold','#E0B76A'],['Noir','#24090F']]),
  _x='edition-06-grand-final-votes-with-televote.xlsx',_s='edition-06-versailles.md'),
 dict(n=7,city='Gustavia',host='Saint Barthélemy',status='done',color='#0000FF',ink='#FFFFFF',img='img/gustavia.png',imgcap='Gustavia harbour drawn in Paint, the edition’s background',full=['Puerto Rico','Singapore','Jamaica'],
  theme=dict(desc='A $0 budget, with a stage drawn in Paint.',font='Comic Sans MS',anim='Teleport movement',colors=[['White','#FFFFFF'],['Black','#000000'],['Blue','#0000FF'],['Yellow','#FFFF00'],['Lime','#00FF00']]),
  _x='edition-07-grand-final-votes-with-televote.xlsx',_s='edition-07-saint-barthelemy.md'),
 dict(n=8,city='New York',host='United States',status='done',color='#FF9A6B',ink='#131A2B',img='img/new-york.jpg',imgcap='New York at sunset, the edition’s background',full=['New Zealand','Singapore','Jamaica'],
  theme=dict(desc='The sun setting over the city, seen from high above, as the lights come on.',font='Sora',anim='Teleport movement',colors=[['Cloud','#FFF3E8'],['Night','#131A2B'],['Dusk','#2F4A73'],['Sunset','#FF9A6B'],['Gold','#FFD257'],['Empire green','#2EE56B']]),
  _x='edition-08-grand-final-votes-with-juries.xlsx',_s='edition-08-new-york.md'),
 dict(n=9,city='Stockholm',host='Sweden',status='done',color='#145CFF',ink='#ECF4FF',img='img/stockholm.jpg',imgcap='Stockholm’s old town turned into a rave, the edition’s background',full=['Belgium'],
  theme=dict(desc='EDM in neon blue and yellow, with lasers over the old town and windows that move like an equalizer.',font='Oxanium',anim='Teleport movement',colors=[['Blue','#145CFF'],['Black','#05060E'],['Midnight','#0E1638'],['Neon yellow','#FFE400'],['Cyan','#1EE2FF'],['Ice','#ECF4FF']]),
  _x='edition-09-grand-final-votes-with-new-juries.xlsx',_s='edition-09-stockholm.md',_sx=['edition-09-semi-final-1-votes.xlsx','edition-09-semi-final-2-votes.xlsx']),
 dict(n=10,city='Kaunas',host='Lithuania',status='done',color='#E8B860',ink='#1C110E',img='img/kaunas.jpg',imgcap='Kaunas old town on an Art Deco evening, the edition’s background',lend={'Guatemala':['Mexico']},
  theme=dict(desc='A glamorous Art Deco evening, with red roofs, glowing windows and golden sun rays.',font='Limelight',anim='Teleport movement',colors=[['Chocolate','#5C3427'],['Brass','#E8B860'],['Espresso','#1C110E'],['Cream','#FAECD4'],['Jade','#5ECDB0'],['Coral','#FF7A5C']]),
  _x='edition-10-grand-final-votes.xlsx',_s='edition-10-kaunas.md',_sx=['edition-10-semi-final-1-votes.xlsx','edition-10-semi-final-2-votes.xlsx']),
 dict(n=11,city='Papeete',host='French Polynesia',status='done',color='#FFB04A',ink='#1F0A2A',img='img/papeete.jpg',imgcap='Papeete harbour at dusk in the style of a Tahitian quilt, the edition’s background',alone=['British Indian Ocean Territory'],
  theme=dict(desc='Papeete harbour at dusk, cut from cloth like a tifaifai, the Tahitian quilt.',font='Lemonada',colors=[['Hibiscus','#B4145A'],['Papaya','#FFB04A'],['Aubergine','#1F0A2A'],['Tiare white','#FFF3E0'],['Lagoon','#3ED6CF'],['Lime','#C6F04E']]),
  _x='edition-11-grand-final-votes.xlsx',_s='edition-11-papeete.md',_sx=['edition-11-semi-final-1-votes.xlsx','edition-11-semi-final-2-votes.xlsx']),
 dict(n=12,city='Riyadh',host='Saudi Arabia',status='done',color='#F2C879',ink='#06201C',img='img/riyadh.jpg',imgcap='The Riyadh skyline behind clay walls, the edition’s background',lend={'El Salvador':['Spain']},
  theme=dict(desc='Glass towers light up the night behind the clay walls and painted doors of the old Najdi city.',font='El Messiri',colors=[['Emerald','#0C6B4C'],['Sand gold','#F2C879'],['Night green','#06201C'],['Cream','#FFF4DC'],['Lavender','#B79CF2'],['Najdi red','#FF7A59']]),
  _x='edition-12-grand-final-votes.xlsx',_s='edition-12-riyadh.md',_sx=['edition-12-semi-final-1-votes.xlsx','edition-12-semi-final-2-votes.xlsx']),
 dict(n=13,city='Miami',host='United States',status='done',color='#FF8FBE',ink='#141B5C',img='img/miami.jpg',imgcap='Ocean Drive at blue hour, the edition’s background',lend={'Nicaragua':['Spain']},
  theme=dict(desc='Neon lights switch on along Ocean Drive, where pastel Art Deco hotels, palm trees and convertibles face the beach.',font='Comfortaa',colors=[['Flamingo','#FF8FBE'],['Lemon','#FFE873'],['Night blue','#141B5C'],['White','#FFFAF2'],['Mint','#6FF0DA'],['Lilac','#C9B5FF']]),
  _x='edition-13-grand-final-votes.xlsx',_s='edition-13-miami.md',_sx=['edition-13-semi-final-1-votes.xlsx','edition-13-semi-final-2-votes.xlsx']),
 dict(n=14,city='Saipan',host='Northern Mariana Islands',status='done',color='#FF8A50',ink='#04213F',img='img/saipan.jpg',imgcap='The Grotto, a sea cave on Saipan, the edition’s background',lend={'El Salvador':['Spain'],'Monaco':['France'],'U.S. Virgin Islands':['Denmark','United States']},
  logo=['img/saipan-logo.png',900,337],note='It was the first edition with odds before the final. Chad was only 22nd of the 26 finalists in them.',
  theme=dict(desc='Sunlight shines up through the water of the Grotto, a sea cave on Saipan, between ancient latte stones and blooming flame trees.',font='Averia Serif Libre',colors=[['Flame tree','#FF8A50'],['Sunny fish','#FFD94A'],['Deep water','#04213F'],['Shell white','#F4FEFF'],['Lagoon','#5CEBEB'],['Plumeria','#FFC2DC']]),
  _x='edition-14-grand-final-votes.xlsx',_s='edition-14-saipan.md',_sx=['edition-14-semi-final-1-votes.xlsx','edition-14-semi-final-2-votes.xlsx']),
 dict(n=15,city='N’Djamena',host='Chad',status='done',color='#FFC247',ink='#2B1036',img='img/ndjamena.jpg',imgcap='Sunset over the Chari river, the edition’s background',lend={'Paraguay':['Argentina','Spain','Uruguay'],'Uruguay':['Argentina','Paraguay','Spain']},
  logo=['img/ndjamena-logo.png',900,350],
  theme=dict(desc='The sun sets over the Chari river, between painted clay houses like the ones in nearby Gaoui.',font='Bricolage Grotesque',colors=[['Millet gold','#FFC247'],['River blue','#8CCBFF'],['Night plum','#2B1036'],['Cream','#FFF4E0'],['Acacia green','#86E3A6'],['Coral','#FF9A86']]),
  _x='edition-15-grand-final-votes.xlsx',_s='edition-15-ndjamena.md',_sx=['edition-15-semi-final-1-votes.xlsx','edition-15-semi-final-2-votes.xlsx']),
 dict(n=16,city='Galway',host='Ireland',status='done',color='#C9B0FF',ink='#10264A',img='img/galway.jpg',imgcap='Galway harbour under a rainbow, the edition’s background',lend={'Paraguay':['Argentina','Spain','Uruguay'],'Uruguay':['Argentina','Paraguay','Spain']},
  logo=['img/galway-logo.png',900,335],
  theme=dict(desc='The rain has just stopped, and a rainbow stands over the painted harbour houses while red-sailed Galway hookers are out on the water.',font='Grandstander',colors=[['Heather','#C9B0FF'],['Door yellow','#FFDD55'],['Harbour navy','#10264A'],['Swan white','#FFF8EA'],['Sky blue','#8FDCF5'],['Sail coral','#FF9A80']]),
  _x='edition-16-grand-final-votes.xlsx',_s='edition-16-galway.md',_sx=['edition-16-semi-final-1-votes.xlsx','edition-16-semi-final-2-votes.xlsx']),
 dict(n=17,city='Ushuaia',host='Argentina',status='done',color='#A6DCFF',ink='#081C33',img='img/ushuaia.jpg',imgcap='Southern lights over Ushuaia, the edition’s background',lend={'Saint Lucia':['France','United Kingdom']},
  logo=['img/ushuaia-logo.png',900,332],
  theme=dict(desc='The southern lights dance over the snowy mountains, the lighthouse turns, and the penguins have a microphone.',font='Sansita Swashed',colors=[['Glacier blue','#A6DCFF'],['Lighthouse red','#FF6B5E'],['Polar night','#081C33'],['Snow white','#F2FAFF'],['Southern lights green','#6CF0B0'],['Sun gold','#FFD34D']]),
  _x='edition-17-grand-final-votes.xlsx',_s='edition-17-ushuaia.md',_sx=['edition-17-semi-final-1-votes.xlsx','edition-17-semi-final-2-votes.xlsx']),
 dict(n=18,city='Hormuz Island',host='Iran',status='done',color='#FFB8B0',ink='#2A0D26',img='img/hormuz.jpg',imgcap='Dawn over the Strait of Hormuz with lanterns on the water, the edition’s background',lend={'Liechtenstein':['Germany'],'Paraguay':['Spain']},
  logo=['img/hormuz-logo.png',900,410],
  theme=dict(desc='At first light, islanders set candle lanterns on the water for everyone lost in the war. White doves fly over the island’s rainbow hills, and ships still wait on the horizon.',font='Markazi Text',colors=[['Salt pink','#FFB8B0'],['Glowing wave','#4DE8E0'],['Night wine','#2A0D26'],['Dove white','#FFF6EF'],['Lantern gold','#FFC857'],['Lilac earth','#D3B5FF']]),
  _x='edition-18-grand-final-votes.xlsx',_s='edition-18-hormuz-island.md',_sx=['edition-18-semi-final-1-votes.xlsx','edition-18-semi-final-2-votes.xlsx']),
 dict(n=19,city='Cotonou',host='Benin',status='done',color='#FFD23F',ink='#0B2B26',img='img/cotonou.jpg',imgcap='Cotonou in wax print cloth, the edition’s background',lend={'Belgium':['France'],'Somalia':['United Kingdom']},
  logo=['img/cotonou-logo.png',900,346],
  theme=dict(desc='The whole show looks like bright wax print cloth, with the Amazon statue in front of a turning sun and motorbike taxis riding past.',font='Ojuju',colors=[['Zemidjan yellow','#FFD23F'],['Parasol orange','#FF7B4A'],['Palm night','#0B2B26'],['Cotton white','#FFF9E8'],['Lagoon blue','#7CCBFF'],['Market pink','#FF9CC8']]),
  _x='edition-19-grand-final-votes.xlsx',_s='edition-19-cotonou.md',_sx=['edition-19-semi-final-1-votes.xlsx','edition-19-semi-final-2-votes.xlsx']),
 dict(n=20,city='St. John’s',host='Antigua and Barbuda',status='done',color='#35DCCF',ink='#24104F',img='img/st-johns.jpg',imgcap='St. John’s at Carnival, the edition’s background',lend={'Belgium':['France'],'Kiribati':['New Zealand','United Kingdom'],'Saint Lucia':['France','United Kingdom'],'Somalia':['United Kingdom']},
  logo=['img/st-johns-logo.png',900,328],
  theme=dict(desc='Antigua’s Carnival celebrates emancipation from slavery, and the whole show joins the parade, with feathers, steel pans and confetti in front of the cathedral.',font='DynaPuff',colors=[['Harbor turquoise','#35DCCF'],['Mango','#FFB02E'],['Carnival night','#24104F'],['Sail white','#FFF6E6'],['Feather pink','#FF8FBC'],['Lime','#C6F04D']]),
  _x='edition-20-grand-final-votes.xlsx',_s='edition-20-st-johns.md',_sx=['edition-20-semi-final-1-votes.xlsx','edition-20-semi-final-2-votes.xlsx']),
 dict(n=21,city='Riga',host='Latvia',status='done',color='#E3B27A',ink='#3A2119',img='img/riga.jpg',imgcap='Riga cut out of cardboard, the edition’s background',lend={'Belgium':['France'],'Estonia':['Finland','Latvia','Lithuania']},
  logo=['img/riga-logo.png',900,312],
  theme=dict(desc='A deliberately cheap edition, with the whole old town cut out of cardboard and paper and held up with tape, sticks and string.',font='Shantell Sans',colors=[['Cardboard','#E3B27A'],['Sticky note yellow','#FFD95A'],['Cocoa','#3A2119'],['Paper white','#FFFAF0'],['Mint paper','#9ED8B0'],['Piggy bank pink','#FF9DB0']]),
  _x='edition-21-grand-final-votes.xlsx',_s='edition-21-riga.md',_sx=['edition-21-semi-final-1-votes.xlsx','edition-21-semi-final-2-votes.xlsx']),
 dict(n=22,city='Victoria',host='Seychelles',status='done',color='#F2C65A',ink='#15101F',img='img/victoria.jpg',imgcap='Victoria plated in gold, the edition’s background',golden='United States',
  lend={'Bahamas':['Barbados','United Kingdom'],'Belgium':['France'],'Estonia':['Finland','Latvia','Lithuania'],'Saint Pierre and Miquelon':['Canada','France']},
  note='The budget was infinite, because an “illionaire” paid for everything.',
  logo=['img/victoria-logo.png',900,380],
  theme=dict(desc='The whole town is plated in gold for one night, and it rains money. The winner’s screen rains banknotes, gold coins and diamonds in place of confetti.',font='Grenze Gotisch',colors=[['Solid gold','#F2C65A'],['Diamond','#BDF0FF'],['Black card','#15101F'],['Champagne white','#FFFBEF'],['Emerald','#4FDDA4'],['Pink pearl','#FFB3C7']]),
  _x='edition-22-grand-final-votes.xlsx',_s='edition-22-victoria.md',_sx=['edition-22-semi-final-1-votes.xlsx','edition-22-semi-final-2-votes.xlsx']),
 dict(n=23,city='Tallinn',host='Estonia',status='done',color='#A9BCFF',ink='#14183A',img='img/tallinn.jpg',imgcap='Tallinn on a white night with delivery robots, the edition’s background',
  lend={'Estonia':['Finland','Latvia'],'Kiribati':['Australia','United Kingdom']},
  logo=['img/tallinn-logo.png',900,332],
  theme=dict(desc='Medieval towers meet delivery robots, and a scanner shows the old town as its glowing digital twin. The winner’s screen rains pixels, cogs and cornflowers.',font='Tektur',colors=[['Cornflower','#A9BCFF'],['Limestone','#F6E8C8'],['Midnight slate','#14183A'],['Cobble white','#F7F4FF'],['Robot mint','#7CF5CF'],['Roof tile','#FF8F6B']]),
  _x='edition-23-grand-final-votes.xlsx',_s='edition-23-tallinn.md',_sx=['edition-23-semi-final-1-votes.xlsx','edition-23-semi-final-2-votes.xlsx']),
 dict(n=24,city='Kihnu',host='Estonia',status='done',color='#FF8474',ink='#3A0B1E',img='img/kihnu.jpg',imgcap='Kihnu knitted stitch by stitch, the edition’s background',wedding=['Latvia','Yemen'],
  lend={'Cyprus':['United Kingdom'],'Estonia':['Finland','Latvia'],'Guam':['United States'],'Hong Kong':['China','United Kingdom']},
  logo=['img/kihnu-logo.png',900,330],
  theme=dict(desc='The whole island is knitted, under a sunset striped like a Kihnu skirt, and a wedding party rides past on sidecar motorbikes. The winner’s screen rains hearts, petals and wedding rings.',font='Briem Hand',colors=[['Skirt red','#FF8474'],['Sea blue','#9AD4FF'],['Dark rowan','#3A0B1E'],['Linen white','#FFF9F0'],['Juniper green','#8FE0A0'],['Midsummer sun','#FFD65C']]),
  _x='edition-24-grand-final-votes.xlsx',_s='edition-24-kihnu.md',_sx=['edition-24-semi-final-1-votes.xlsx','edition-24-semi-final-2-votes.xlsx']),
 dict(n=25,city='London',host='United Kingdom',status='done',color='#FF86C3',ink='#1A1418',img='img/london.jpg',imgcap='London as a punk comic book, the edition’s background',double='Antigua and Barbuda',pocket=['Cape Verde','Belize'],alone=['Cape Verde'],
  lend={'Cameroon':['United Kingdom'],'Cyprus':['United Kingdom'],'Estonia':['Latvia','Lithuania'],'Gibraltar':['United Kingdom'],'Hong Kong':['China','United Kingdom'],'Tanzania':['Germany','United Kingdom'],'Yemen':['Saudi Arabia','United Kingdom'],'Åland Islands':['Sweden']},
  note='It was the silver jubilee edition.',
  logo=['img/london-logo.png',900,389],
  theme=dict(desc='London becomes a punk comic book, with wobbly ink lines, halftone dots and red buses full of punks. The winner’s screen rains comic bursts, red buses and silver coins for the twenty-fifth edition.',font='Big Shoulders',colors=[['Punk pink','#FF86C3'],['Cab light yellow','#F4F05A'],['Ink black','#1A1418'],['Poster white','#FFFBF0'],['Thames blue','#8FC4FF'],['Jubilee silver','#E3E8F2']]),
  _x='edition-25-grand-final-votes.xlsx',_s='edition-25-london.md',_sx=['edition-25-semi-final-1-votes.xlsx','edition-25-semi-final-2-votes.xlsx']),
 dict(n=26,city='Riga',host='Latvia',status='next',color='#54595d',ink='#ffffff'),
]
CODE={'Morocco':'ma','Ghana':'gh','Iceland':'is','Georgia':'ge','New Zealand':'nz','Isle of Man':'im','Canary Islands':'ic','Austria':'at','Singapore':'sg','South Korea':'kr','Canada':'ca','Netherlands':'nl','United States':'us','Greece':'gr','Northern Ireland':'gb-nir','Indonesia':'id','Japan':'jp','French Southern & Antarctic Lands':'tf','Estonia':'ee','France':'fr','Brazil':'br','Spain':'es','Senegal':'sn','Azores':'pt-20','Andorra':'ad','Denmark':'dk','Finland':'fi','Germany':'de','Israel':'il','Italy':'it','Monaco':'mc','San Marino':'sm','Sweden':'se','Ukraine':'ua','Kenya':'ke','Colombia':'co','England':'gb-eng','Scotland':'gb-sct','Gibraltar':'gi','Puerto Rico':'pr','Guam':'gu','Portugal':'pt','United Kingdom':'gb','Australia':'au','Belgium':'be','China':'cn','Côte d\'Ivoire':'ci','Egypt':'eg','Jamaica':'jm','Mexico':'mx','Micronesia':'fm','Norway':'no','Argentina':'ar','Cape Verde':'cv','Dominican Republic':'do','Jersey':'je','Madeira':'pt-30','Palau':'pw','Croatia':'hr','Hungary':'hu','India':'in','Ireland':'ie','Luxembourg':'lu','Malta':'mt','Philippines':'ph','Poland':'pl','South Africa':'za','Switzerland':'ch','Bahamas':'bs','Bermuda':'bm','French Polynesia':'pf','Hong Kong':'hk','Liechtenstein':'li','Macao':'mo','Mauritius':'mu','Saint Barthélemy':'bl','Seychelles':'sc','Czechia':'cz','Lebanon':'lb','Thailand':'th','Türkiye':'tr','United Arab Emirates':'ae','Anguilla':'ai','Antigua and Barbuda':'ag','British Virgin Islands':'vg','Dominica':'dm','Guadeloupe':'gp','Montserrat':'ms','Saint Kitts and Nevis':'kn','Saint Martin':'mf','Sint Maarten':'sx','U.S. Virgin Islands':'vi','American Samoa':'as','Aruba':'aw','Curaçao':'cw','Faroe Islands':'fo','Liberia':'lr','Nigeria':'ng','Greenland':'gl','Martinique':'mq','Lithuania':'lt','Latvia':'lv','Åland Islands':'ax','Armenia':'am','Namibia':'na','Northern Mariana Islands':'mp','Serbia':'rs','Chile':'cl','Guatemala':'gt','Guernsey':'gg','New Caledonia':'nc','Saudi Arabia':'sa','Peru':'pe','Eswatini':'sz','El Salvador':'sv','Bosnia and Herzegovina':'ba','Mozambique':'mz','Pakistan':'pk','Somalia':'so','Niger':'ne','Chad':'td','Venezuela':'ve','Laos':'la','British Indian Ocean Territory':'io','Malaysia':'my','Nicaragua':'ni','Bangladesh':'bd','Bolivia':'bo','Vanuatu':'vu','Uruguay':'uy','Taiwan':'tw','Togo':'tg','Vietnam':'vn','Bahrain':'bh','Central African Republic':'cf','Ethiopia':'et','Mali':'ml','Palestine':'ps','Réunion':'re','Saint Lucia':'lc','Slovakia':'sk','Slovenia':'si','Cuba':'cu','Gabon':'ga','Marshall Islands':'mh','Paraguay':'py','Bhutan':'bt','Guinea':'gn','Mauritania':'mr','Montenegro':'me','Nepal':'np','Oman':'om','Tunisia':'tn','Cameroon':'cm','Mayotte':'yt','Tuvalu':'tv','Yemen':'ye','Benin':'bj','Honduras':'hn','Iran':'ir','Saint Vincent and the Grenadines':'vc','Burkina Faso':'bf','French Guiana':'gf','Mongolia':'mn','Fiji':'fj','Gambia':'gm','Kiribati':'ki','Wallis and Futuna':'wf','Cyprus':'cy','Saint Pierre and Miquelon':'pm','Syria':'sy','Western Sahara':'eh','Barbados':'bb','Burundi':'bi','Grenada':'gd','Sudan':'sd','Zimbabwe':'zw','Brunei':'bn','Djibouti':'dj','Tanzania':'tz','Uganda':'ug','Afghanistan':'af','Belize':'bz','Vatican City':'va'}
LEND={'Azores':['Portugal'],'Canary Islands':['Spain'],'Isle of Man':['United Kingdom'],'Northern Ireland':['Ireland','United Kingdom'],'French Southern & Antarctic Lands':['France'],'Andorra':['France','Spain'],'England':['United Kingdom'],'Gibraltar':['Spain','United Kingdom'],'Guam':['Japan','United States'],'Monaco':['France','Italy'],'Puerto Rico':['Spain','United States'],'San Marino':['Italy'],'Scotland':['United Kingdom'],'Micronesia':['Japan','United States'],'Cape Verde':['Portugal'],'Dominican Republic':['Spain'],'Jersey':['United Kingdom'],'Madeira':['Portugal'],'Palau':['United States'],'Bahamas':['United Kingdom'],'Bermuda':['United Kingdom'],'French Polynesia':['France'],'Hong Kong':['United Kingdom'],'Liechtenstein':['Austria','Germany','Switzerland'],'Macao':['Portugal'],'Mauritius':['France','United Kingdom'],'Saint Barthélemy':['France','Sweden'],'Seychelles':['France','United Kingdom'],'Anguilla':['United Kingdom'],'Antigua and Barbuda':['United Kingdom'],'British Virgin Islands':['United Kingdom'],'Dominica':['United Kingdom'],'Guadeloupe':['France'],'Montserrat':['United Kingdom'],'Saint Kitts and Nevis':['United Kingdom'],'Saint Martin':['France'],'Sint Maarten':['Netherlands'],'U.S. Virgin Islands':['United States'],'American Samoa':['United States'],'Aruba':['Netherlands'],'Curaçao':['Netherlands'],'Faroe Islands':['Denmark'],'Liberia':['United States'],'Åland Islands':['Finland','Sweden'],'Estonia':['Finland'],'Greenland':['Canada','Denmark'],'Martinique':['France'],'Guatemala':['El Salvador','Mexico','Nicaragua','Spain'],'Guernsey':['United Kingdom'],'Namibia':['South Africa'],'New Caledonia':['France'],'Northern Mariana Islands':['Japan','United States'],'British Indian Ocean Territory':['United Kingdom'],'Chad':['France'],'El Salvador':['Guatemala','Nicaragua','Spain'],'Eswatini':['South Africa'],'Laos':['France'],'Mozambique':['Portugal'],'Nicaragua':['El Salvador','Guatemala','Spain'],'Niger':['France'],'Somalia':['Italy'],'Bangladesh':['India'],'Morocco':['France'],'Togo':['France'],'Uruguay':['Argentina','Spain'],'Vanuatu':['France'],'Vietnam':['France'],'Bahrain':['Saudi Arabia'],'Central African Republic':['France'],'Mali':['France'],'Réunion':['France'],'Saint Lucia':['France'],'Senegal':['France'],'Gabon':['France'],'Marshall Islands':['Japan','United States'],'Paraguay':['Argentina','Spain'],'Bhutan':['India'],'Guinea':['France'],'Mauritania':['France'],'Nepal':['India'],'Oman':['Saudi Arabia'],'Tunisia':['France'],'Belgium':['France','Netherlands'],'Cameroon':['France','United Kingdom'],'Mayotte':['France'],'Tuvalu':['United Kingdom'],'Yemen':['United Kingdom'],'Benin':['France'],'Honduras':['Spain'],'Saint Vincent and the Grenadines':['United Kingdom'],'Singapore':['Indonesia','United Kingdom'],'Burkina Faso':['France'],'French Guiana':['France'],'Jamaica':['United Kingdom'],'Philippines':['Spain'],'Fiji':['United Kingdom'],'Gambia':['United Kingdom'],'Kiribati':['United Kingdom'],'Wallis and Futuna':['France'],'New Zealand':['United Kingdom'],'Cyprus':['Greece','United Kingdom'],'Saint Pierre and Miquelon':['France'],'Syria':['France','Palestine'],'Western Sahara':['Spain'],'Barbados':['Bahamas','United Kingdom'],'Burundi':['Belgium'],'Grenada':['United Kingdom'],'Ghana':['United Kingdom'],'Sudan':['United Kingdom'],'Switzerland':['France','Italy'],'Zimbabwe':['South Africa','United Kingdom'],'Brunei':['United Kingdom'],'Djibouti':['France'],'Tanzania':['Germany','Uganda','United Kingdom'],'Uganda':['Tanzania','United Kingdom'],'Afghanistan':['Pakistan'],'Belize':['United Kingdom'],'Vatican City':['Italy']}
SET=sorted([12,10,8,7,6,5,4,3,2,1])
names=set()
def grid(R,V,C,tot,w,double=None):
    """One set of points as {voter: {entry: points}}, checked against the totals. The points of `double` count twice."""
    assert double is None or double in V,(w,double)
    for v in V: assert sorted(R[c][v] for c in C if v in R[c])==[p*(1+(v==double)) for p in SET],(w,v)
    for c in C: assert c not in R[c] and sum(R[c].values())==tot[c],(w,c)
    return {v:{c:R[c][v] for c in C if v in R[c]} for v in V}
for e in ED:
    if e['status']!='done': continue
    x=votes(os.path.join(B,e.pop('_x')));(s,semis,run)=sheet(os.path.join(B,e.pop('_s')))
    # V votes in the final (W without the Rest of the World), C is in it
    W=sorted(set(x['JURY']['v'])-{ROTW,ROBOT},key=fold);V=W+[v for v in (ROTW,ROBOT) if v in x['JURY']['v']];C=sorted(s,key=fold);e['countries']=W
    if V!=W: e['voters']=V
    assert set(V)==set(x['TELEVOTE']['v'])>=set(C)==set(x['JURY']['rows'])==set(x['TELEVOTE']['rows'])
    if run: e['run']=run
    if semis:
        e['semis']=semis;inn={c for m in semis for c in m['order']}
        out=inn-set(C)
        field=inn|set(C)
        if set(W)!=field: assert W==C,'voters';e['voters']=V;e['countries']=sorted(field,key=fold)
        # qualifiers are placed above everyone who went out, and each semi sends the same number
        # (an entry with a golden ticket went out and was let back into the final)
        assert e.get('golden',C[0]) in C and (e.get('golden') is None or e['golden'] in inn),'golden ticket'
        through=[[c not in out and c!=e.get('golden') for c in m['order']] for m in semis]
        assert all(t==sorted(t,reverse=True) for t in through) and len({sum(t) for t in through})==1,'qualifiers'
        # the votes in each semi-final, if there are files for them
        for m,f in zip(semis,e.pop('_sx',[])):
            y=votes(os.path.join(B,f));K=m['order'];U=sorted(K+m['also'],key=fold)
            for k,key in (('JURY','jury'),('TELEVOTE','tele')):
                assert set(y[k]['v'])==set(U) and set(y[k]['rows'])==set(K),(e['n'],m['n'],k)
                m[key+'v']=grid(y[k]['rows'],U,K,m[key],(e['n'],m['n'],k))
    else: assert W==C
    names|=set(e['countries']);fix=e.get('fix',{});assert sum(fix.values())==0
    for k,key in (('JURY','jury'),('TELEVOTE','tele')):
        e[key]=grid(x[k]['rows'],[v for v in V if k=='JURY' or v!=ROBOT],C,x[k]['tot'],(e['n'],k),e.get('double') if k=='JURY' else None)
    for c in C:
        j,t=x['JURY']['tot'][c],x['TELEVOTE']['tot'][c]
        d=fix.get(c,0)
        assert s[c][1:]==(j+d,t,j+t+d) and x['COMBINED']['tot'][c]==j+t,c
    o=sorted(C,key=lambda c:s[c][0]);ranked(s,o)
    e['order']=o;print(e['n'],len(V),len(C),sum(s[c][3] for c in C),o[:3])
D={'editions':ED,'countries':[{'name':n,'flag':CODE[n],'slug':re.sub('[^a-z]+','-',fold(n)).strip('-'),**({'lend':LEND[n]} if n in LEND else {})} for n in sorted(names,key=fold)]}
json.dump(D,open(OUT,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(names),'countries')
# singers, songs and teams are in data/people.json, which is edited by hand
ppl=json.load(open(os.path.join(os.path.dirname(OUT),'people.json'),encoding='utf-8'))
for e in ED:
    have=set(ppl['entries'].get(str(e['n']),{}));want=set(e.get('countries',[]))
    if have-want: print('people.json: not in edition',e['n'],sorted(have-want))
    if want-have: print('people.json: no artist in edition',e['n'],sorted(want-have))
if names-set(ppl['countries']): print('people.json: no team for',sorted(names-set(ppl['countries'])))

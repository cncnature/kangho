# 시크릿 카드 그림: 어른 인물의 평상복과 일상. 몸을 강조하지 않고, 속옷이나 노출 없이, 자연스러운 자세로 그린다
import subprocess, os, re, sys
from cast import C
sys.stdout.reconfigure(line_buffering=True)
E = 'a fictional East Asian woman'
X = {  # 강호 명단에 없는 사람들
 'guide': (E, 30, 'oval face, warm brown eyes, relaxed smile', 'dark brown hair in a low bun with loose strands'),
 'maker': (E, 28, 'freckled face, dark eyes, frank grin', 'messy dark brown hair tied up, goggles on the head'),
 'lab': (E, 31, 'calm delicate face, thoughtful brown eyes, small smile', 'black hair in a loose bun'),
 'rin': ('a fictional Japanese woman', 29, 'sharp cool face, dark eyes, faint smile', 'short tousled black hair'),
 'naila': ('a fictional Egyptian woman', 31, 'bronze skin, strong dark brows, amber eyes, warm smile', 'long black wavy hair in a braid'),
 'elodie': ('a fictional French woman', 32, 'fair freckled face, green eyes, wry smile', 'curly auburn hair, loose updo'),
 'luiza': ('a fictional Brazilian woman', 28, 'brown skin, bright eyes, big laugh', 'dark curly shoulder-length hair'),
 'maddie': ('a fictional African American woman', 33, 'dark brown skin, steady eyes, soft smile', 'dark curly hair in a loose bun'),
 'sigrun': ('a fictional Icelandic woman', 36, 'fair skin, pale blue eyes, light freckles, kind smile', 'long silver-blonde braid') }
FIX = {'s_gaebang': ('honest mature face of a woman in her mid thirties, soft brown eyes, small smile', 'dark hair swept back in a low bun'), 's_sorim': ('friendly mature face of a woman in her late thirties, warm brown eyes, thick natural brows, calm smile', 'dark brown hair tied low, no bangs'),
  'jinryeong': ('solemn mature face, porcelain skin, jade green eyes', 'black hair in an elegant updo'),
  'merchant': ('mysterious elegant face, golden brown eyes, faint smile', 'violet black hair in a loose bun'), 's_ami': ('gentle mature face of a woman in her mid thirties, soft downturned eyes, tender smile', 'dark violet-black hair parted in the middle, low bun with one white flower'), 's_haenam': ('sun-kissed lively mature face of a woman in her early thirties, blue-grey eyes, open smile', 'long dark blue hair swept back, thin orange headband'),
  'yeonhwa': ('a mature elegant face of a woman in her mid thirties, violet eyes, wry smile', 'shoulder-length wavy dark purple hair, loose'), 'yahui': ('bare uncovered face, no mask, intense violet eyes, faint smile', 'dark violet hair, swept fringe')}
O = {  # 옷차림, 장면
 'guide': ('navy sleeveless running top, black leggings and a light zip jacket', 'tying a running shoe on a bench at a riverside park in the morning'),
 'maker': ('white tank top, denim shorts and a canvas tool belt', 'fixing an old radio at a sunny workshop table'),
 'lab': ('sleeveless white knit top and a navy mini skirt', 'writing in a notebook in front of a big blue aquarium tank'),
 'merchant': ('violet sleeveless top and a black pleated mini skirt, sheer lilac scarf over the shoulders', 'sorting old teacups at a night flea market'),
 'inn': ('red sleeveless blouse and a dark mini skirt with an apron', 'carrying a pot in a cosy kitchen after closing time'),
 'healer': ('mint tank top, linen shorts and a straw hat', 'sitting under the eaves with several cats on a rainy day'),
 'smith': ('grey tank top and work shorts', 'laughing with a stick of candy at a village market'),
 'seolha': ('white sleeveless knit top, white leggings and a fluffy open cardigan', 'eating dumplings on the wooden porch of a snowy hot spring town'),
 'yeonhwa': ('purple tank top and a denim mini skirt', 'eating rice cakes on temple stairs'),
 'jeokwol': ('black tank top, black shorts and an open red leather jacket', 'practising handwriting at a small desk by lamplight'),
 'yahui': ('black loose running tank top down to the hips and black leggings', 'sipping tea at a corner table of a quiet cafe'),
 'gumiho': ('pink sleeveless top and a white pleated mini skirt, white fox ears', 'holding a handkerchief under cherry blossoms'),
 'heukgyo': ('white tank top, navy denim shorts and an open captain jacket', 'holding a bouquet on a sunny harbour pier'),
 'captain': ('grey sleeveless turtleneck and a charcoal mini skirt with tights', 'looking at a wristwatch at an outdoor cafe'),
 'saran': ('turquoise sleeveless top and a long open white shirt over shorts', 'stargazing on a palace terrace beside a telescope'),
 'baekgol': ('lavender sleeveless blouse and a grey mini skirt with tights, new apron', 'proudly holding a plate of dumplings in a kitchen, no horns'),
 'jinryeong': ('black and gold sleeveless top and a pleated mini skirt', 'looking amazed at coins in the palm at a lively street market'),
 'jeokryeon': ('dark red high crew-neck sleeveless knit top, black leggings and an open cardigan', 'mending a small braided charm by a window, no horns'),
 'mukryeon': ('charcoal sleeveless blouse and a grey pencil-pleated mini skirt', 'doing accounts with an abacus at a tidy desk'),
 's_hwasan': ('pink sleeveless tennis top and a white tennis skirt', 'brewing tea under a plum tree'),
 's_mudang': ('sky blue long sleeveless yoga top and white leggings', 'doing slow tai chi on a mountain rock with a small bird on the shoulder'),
 's_gollyun': ('white tank top, beige hiking shorts and a windbreaker', 'sitting on a tiled rooftop with a paper map'),
 's_ami': ('pale yellow sleeveless top and a cream mini skirt', 'feeding a small bandaged sparrow in a garden'),
 's_hyeolgyo': ('crimson sleeveless top and a black mini skirt', 'watering a single rose in a castle garden, no horns'),
 's_jeomchang': ('yellow running tank top and black running shorts', 'jogging on a mountain trail at sunrise'),
 's_gaebang': ('blue high crew-neck sleeveless top and patched denim shorts', 'standing upright and drying a wooden bowl with a cloth beside a village well'),
 's_sorim': ('orange sleeveless top and brown leggings', 'shaping dumplings at a wooden table'),
 's_jongnam': ('slate blue sleeveless blouse and a neat dark mini skirt', 'resting in an armchair with a closed account book'),
 's_gongdong': ('red long tank top with an open hoodie and grey leggings', 'wrapped in a blanket on a sofa with a cup of cocoa'),
 's_cheongseong': ('dark green sleeveless top and black shorts', 'walking through a lantern festival at night'),
 's_hyeongsan': ('pale jade sleeveless top and a long cardigan over a mini skirt', 'playing a wooden flute by a lake'),
 's_haenam': ('white tank top, orange shorts and a shell necklace', 'collecting shells on a beach next to a turtle'),
 's_jeonjin': ('periwinkle sleeveless top and white leggings', 'reading a diary by a window in the morning'),
 's_dangga': ('green sleeveless blouse and a purple mini skirt', 'arranging perfume bottles on a windowsill'),
 's_nokrim': ('olive tank top, brown shorts and hiking boots', 'waving on a forest path'),
 's_magyo': ('black sleeveless top with red trim neatly tucked into a dark red mini skirt', 'sitting at a rooftop table at sunrise and holding a bowl of rice porridge with both hands'),
 'rin': ('navy tank top, black shorts and an open shirt', 'writing in a small notebook in front of a convenience store'),
 'naila': ('sand-coloured sleeveless top and an ochre mini skirt', 'carrying a tea tray in a lively teahouse'),
 'elodie': ('black sleeveless top and a plaid mini skirt', 'holding a fresh baguette in a bakery queue'),
 'luiza': ('green football tank top and denim shorts', 'holding a football in a street full of potted plants'),
 'maddie': ('white tank top, dark jeans shorts and a trench coat', 'looking at the stars from a city rooftop'),
 'sigrun': ('blue sleeveless base layer, grey leggings and a patterned sweater tied around the shoulders', 'knitting by a window with northern lights') }
def prompt(k):
    if k in X: who, age, face, hair = X[k]
    else: who, age, face, hair = C['hero1' if k == 's_gaebang' else k][:4]
    if k in FIX: face, hair = FIX[k]
    hair = ', '.join(x.strip() for x in hair.split(',') if not re.search('horn|crown', x)); age = max(32, age); who = who.replace('a beautiful fictional', 'a fictional'); wear, scene = O[k]
    return f"Semi-realistic digital painting, painterly illustration with visible soft brush strokes, not a photograph. Waist-up slice-of-life portrait, face clearly visible and the focus of the picture, eye-level view. {who}, a mature adult {age} years old, {face}. Hair: {hair}. Wearing {wear}: casual everyday clothes with a round crew neckline that covers the chest up to the collarbones, fully dressed. Natural healthy adult proportions, relaxed candid posture. She is {scene}. Warm natural light, wholesome friendly mood, detailed cosy background, no text."
if __name__ == '__main__':
    os.makedirs('/tmp/zi/card', exist_ok=True)
    for i, k in enumerate(sys.argv[1:] or O):
        o = f'/tmp/zi/card/{k}.png'
        if os.path.exists(o): continue
        t = '/tmp/zi/card/_t.png'; subprocess.run(['bash', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen.sh'), t, str(3000 + list(O).index(k)), '400x480', '6', prompt(k)], stdout=subprocess.DEVNULL)
        if os.path.exists(t): os.rename(t, o); print(k)

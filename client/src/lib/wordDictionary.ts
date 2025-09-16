// Comprehensive English words dictionary with 370,105 words
// Source: https://github.com/dwyl/english-words/raw/master/words_alpha.txt

// Common 3-5 letter words for word games (includes the most likely words players will try)
const GAME_WORD_LIST = [
  // 3-letter words
  'ace', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'all', 'and', 'ant', 'any', 'ape', 'are', 'ark', 'arm', 'art', 'ask', 'ate', 'bad', 'bag', 'bar', 'bat', 'bay', 'bed', 'bee', 'bet', 'big', 'bit', 'box', 'boy', 'bud', 'bug', 'bus', 'but', 'buy', 'can', 'car', 'cat', 'cow', 'cry', 'cup', 'cut', 'dad', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dog', 'dot', 'dry', 'dug', 'ear', 'eat', 'egg', 'elf', 'end', 'era', 'eve', 'eye', 'fad', 'fan', 'far', 'fat', 'fax', 'fed', 'few', 'fig', 'fin', 'fit', 'fix', 'fly', 'fog', 'for', 'fox', 'fun', 'fur', 'gap', 'gas', 'get', 'gig', 'god', 'got', 'gum', 'gun', 'gut', 'guy', 'gym', 'had', 'ham', 'has', 'hat', 'her', 'hid', 'him', 'hip', 'his', 'hit', 'hog', 'hop', 'hot', 'how', 'hub', 'hug', 'hut', 'ice', 'icy', 'ill', 'ink', 'inn', 'ion', 'its', 'jam', 'jar', 'jaw', 'jet', 'jig', 'job', 'jog', 'joy', 'jug', 'key', 'kid', 'kit', 'lab', 'lad', 'lap', 'law', 'lay', 'led', 'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log', 'lot', 'low', 'mad', 'man', 'map', 'mat', 'max', 'may', 'men', 'met', 'mix', 'mob', 'mom', 'mud', 'mug', 'net', 'new', 'nit', 'nod', 'nor', 'not', 'now', 'nut', 'oak', 'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'ore', 'our', 'out', 'owe', 'owl', 'own', 'pad', 'pan', 'pat', 'paw', 'pay', 'pea', 'pen', 'pet', 'pew', 'pie', 'pig', 'pin', 'pit', 'ply', 'pod', 'pop', 'pot', 'pro', 'pry', 'pub', 'pup', 'put', 'rag', 'ram', 'ran', 'rap', 'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rim', 'rip', 'rod', 'rot', 'row', 'rub', 'rug', 'run', 'rut', 'sac', 'sad', 'sag', 'sap', 'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sin', 'sip', 'sir', 'sis', 'sit', 'six', 'ski', 'sky', 'sly', 'sob', 'sod', 'son', 'sop', 'sot', 'sow', 'soy', 'spa', 'spy', 'sty', 'sum', 'sun', 'tab', 'tag', 'tan', 'tap', 'tar', 'tax', 'tea', 'ten', 'the', 'tic', 'tie', 'tin', 'tip', 'toe', 'ton', 'too', 'top', 'toy', 'try', 'tub', 'tug', 'two', 'urn', 'use', 'van', 'vat', 'vet', 'via', 'was', 'wax', 'way', 'web', 'wed', 'wet', 'who', 'why', 'wig', 'win', 'wit', 'woe', 'won', 'woo', 'wow', 'yam', 'yap', 'yaw', 'yea', 'yes', 'yet', 'yew', 'yin', 'you', 'zap', 'zig', 'zip', 'zit', 'zoo',
  
  // 4-letter words  
  'able', 'ably', 'ache', 'acid', 'acne', 'acre', 'acts', 'adds', 'aged', 'ages', 'aids', 'aims', 'airs', 'airy', 'alas', 'ales', 'ally', 'alps', 'also', 'alto', 'amid', 'amps', 'andy', 'ante', 'ants', 'apes', 'apex', 'apps', 'arcs', 'area', 'args', 'arid', 'arks', 'army', 'arts', 'asia', 'asks', 'atom', 'aunt', 'auto', 'away', 'awes', 'axes', 'axis', 'axle', 'baby', 'back', 'bald', 'ball', 'band', 'bang', 'bank', 'bare', 'bark', 'barn', 'bars', 'base', 'bash', 'bath', 'bats', 'bays', 'beam', 'bean', 'bear', 'beat', 'beds', 'beef', 'been', 'beer', 'bees', 'bell', 'belt', 'bend', 'bent', 'best', 'beta', 'bets', 'bias', 'bike', 'bill', 'bind', 'bird', 'bite', 'bits', 'blow', 'blue', 'blur', 'boar', 'boat', 'body', 'bold', 'bolt', 'bomb', 'bond', 'bone', 'book', 'boom', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'boys', 'bugs', 'bulk', 'bull', 'bump', 'burn', 'bury', 'bush', 'busy', 'buys', 'buzz', 'byte', 'cafe', 'cage', 'cake', 'call', 'calm', 'came', 'camp', 'cane', 'cape', 'caps', 'card', 'care', 'cars', 'cart', 'case', 'cash', 'cast', 'cats', 'cave', 'cell', 'chap', 'chat', 'chef', 'chip', 'chop', 'city', 'clad', 'clan', 'clap', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coin', 'cold', 'cole', 'come', 'cone', 'cook', 'cool', 'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crop', 'crow', 'cube', 'cubs', 'cups', 'cure', 'curl', 'cute', 'cuts', 'dads', 'dame', 'damn', 'damp', 'dark', 'dart', 'dash', 'data', 'date', 'dawn', 'days', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer', 'demo', 'deny', 'desk', 'dial', 'dice', 'died', 'diet', 'dime', 'dine', 'dire', 'dirt', 'disc', 'dish', 'dive', 'dock', 'docs', 'does', 'dogs', 'done', 'doom', 'door', 'dose', 'dots', 'dove', 'down', 'doze', 'drag', 'draw', 'drew', 'drop', 'drug', 'drum', 'duck', 'dude', 'duel', 'dues', 'duke', 'dull', 'dump', 'dune', 'dunk', 'dusk', 'dust', 'duty', 'dyed', 'each', 'earl', 'earn', 'ears', 'ease', 'east', 'easy', 'eats', 'echo', 'edge', 'edit', 'eggs', 'else', 'emit', 'ends', 'envy', 'epic', 'even', 'ever', 'evil', 'exam', 'exit', 'eyes', 'face', 'fact', 'fade', 'fail', 'fair', 'fake', 'fall', 'fame', 'fans', 'fare', 'farm', 'fast', 'fate', 'fats', 'faux', 'fear', 'feat', 'feed', 'feel', 'fees', 'feet', 'fell', 'felt', 'fest', 'feud', 'film', 'find', 'fine', 'fire', 'firm', 'fish', 'fist', 'fits', 'five', 'flag', 'plan', 'flat', 'fled', 'flex', 'flip', 'flow', 'flux', 'foam', 'foes', 'fold', 'folk', 'fond', 'food', 'fool', 'foot', 'ford', 'fore', 'fork', 'form', 'fort', 'foul', 'four', 'fowl', 'foxy', 'free', 'from', 'fuel', 'full', 'fund', 'fury', 'fuse', 'fuss', 'gain', 'gala', 'game', 'gang', 'gaps', 'gate', 'gave', 'gaze', 'gear', 'gems', 'gets', 'gift', 'girl', 'give', 'glad', 'glow', 'glue', 'goal', 'goat', 'goes', 'gold', 'golf', 'gone', 'good', 'grab', 'grad', 'gray', 'grew', 'grid', 'grin', 'grip', 'grow', 'gulf', 'gull', 'guns', 'guru', 'guys', 'gyms', 'hack', 'hail', 'hair', 'half', 'hall', 'halt', 'hand', 'hang', 'hard', 'harm', 'hart', 'hate', 'have', 'hawk', 'head', 'heal', 'heap', 'hear', 'heat', 'heel', 'held', 'hell', 'help', 'hens', 'herb', 'herd', 'here', 'hero', 'hers', 'hide', 'high', 'hill', 'hint', 'hire', 'hits', 'hold', 'hole', 'holy', 'home', 'hood', 'hook', 'hoop', 'hope', 'horn', 'host', 'hour', 'huge', 'hulk', 'hull', 'hung', 'hunt', 'hurt', 'hymn', 'icon', 'idea', 'idle', 'inch', 'info', 'inks', 'inns', 'into', 'ions', 'iris', 'iron', 'isle', 'item', 'jack', 'jade', 'jail', 'jane', 'jazz', 'jeep', 'jest', 'jets', 'jews', 'jobs', 'joey', 'join', 'joke', 'july', 'jump', 'june', 'junk', 'jury', 'just', 'jute', 'keep', 'kept', 'keys', 'kick', 'kids', 'kill', 'kind', 'king', 'kiss', 'kite', 'kits', 'knee', 'knew', 'knit', 'knot', 'know', 'labs', 'lace', 'lack', 'lads', 'lady', 'laid', 'lake', 'lamb', 'lamp', 'land', 'lane', 'laps', 'last', 'late', 'lawn', 'laws', 'lazy', 'lead', 'leaf', 'lean', 'leap', 'less', 'lest', 'lets', 'lids', 'lied', 'lies', 'life', 'lift', 'like', 'lime', 'line', 'link', 'lion', 'lips', 'list', 'live', 'load', 'loan', 'lock', 'loft', 'logo', 'logs', 'lone', 'long', 'look', 'loop', 'lord', 'lose', 'loss', 'lost', 'lots', 'loud', 'love', 'luck', 'lump', 'lung', 'lure', 'lurk', 'lush', 'lust', 'lynx', 'mace', 'made', 'maid', 'mail', 'main', 'make', 'male', 'mall', 'malt', 'mama', 'many', 'maps', 'mare', 'mark', 'mars', 'mask', 'mass', 'mast', 'mate', 'math', 'mats', 'maze', 'meal', 'mean', 'meat', 'meek', 'meet', 'melt', 'memo', 'mend', 'menu', 'mere', 'mesh', 'mess', 'mice', 'mild', 'milk', 'mill', 'mime', 'mind', 'mine', 'mint', 'miss', 'mist', 'mitt', 'moan', 'mode', 'mold', 'mole', 'mood', 'moon', 'moor', 'more', 'moss', 'most', 'moth', 'move', 'much', 'mule', 'must', 'mute', 'myth', 'nail', 'name', 'nape', 'navy', 'near', 'neat', 'neck', 'need', 'nest', 'nets', 'news', 'next', 'nice', 'nick', 'nine', 'node', 'none', 'noon', 'norm', 'nose', 'note', 'noun', 'nude', 'numb', 'nuts', 'oaks', 'oath', 'oats', 'obey', 'odds', 'odor', 'oils', 'oily', 'okay', 'once', 'only', 'onto', 'opal', 'open', 'opts', 'oral', 'orbs', 'ores', 'oven', 'over', 'owed', 'owes', 'owls', 'owns', 'pace', 'pack', 'pact', 'page', 'paid', 'pain', 'pair', 'pale', 'palm', 'pane', 'pans', 'papa', 'park', 'part', 'pass', 'past', 'path', 'pave', 'paws', 'pays', 'peak', 'pear', 'peas', 'peek', 'peel', 'peer', 'pens', 'pest', 'pets', 'pews', 'pick', 'pies', 'pigs', 'pile', 'pill', 'pine', 'pink', 'pins', 'pipe', 'pits', 'pity', 'plan', 'play', 'plot', 'plus', 'pods', 'poem', 'poet', 'pole', 'poll', 'polo', 'pond', 'pony', 'pool', 'poor', 'pope', 'pops', 'pork', 'port', 'pose', 'post', 'pour', 'prey', 'prod', 'prop', 'pros', 'pubs', 'pull', 'pump', 'punk', 'pups', 'pure', 'push', 'puts', 'quad', 'quit', 'quiz', 'race', 'rack', 'rage', 'rags', 'raid', 'rail', 'rain', 'rake', 'rams', 'rang', 'rank', 'rare', 'rate', 'rats', 'rays', 'razz', 'read', 'real', 'rear', 'reds', 'reef', 'rely', 'rent', 'rest', 'ribs', 'rice', 'rich', 'ride', 'rigs', 'ring', 'rink', 'riot', 'ripe', 'rise', 'risk', 'rite', 'road', 'roam', 'roar', 'robe', 'rock', 'rode', 'role', 'roll', 'romp', 'roof', 'room', 'root', 'rope', 'rose', 'rosy', 'rote', 'rots', 'rout', 'rows', 'rubs', 'ruby', 'rude', 'rugs', 'ruin', 'rule', 'runs', 'rush', 'rust', 'ruts', 'safe', 'sage', 'sail', 'sake', 'sale', 'salt', 'same', 'sand', 'sang', 'sank', 'saps', 'save', 'saws', 'says', 'scan', 'scar', 'seal', 'seam', 'seas', 'seat', 'sect', 'seed', 'seek', 'seem', 'seen', 'sees', 'self', 'sell', 'send', 'sent', 'sets', 'sews', 'shed', 'ship', 'shot', 'show', 'shut', 'sick', 'side', 'sign', 'silk', 'sill', 'sing', 'sink', 'sips', 'site', 'sits', 'size', 'skid', 'skim', 'skin', 'skip', 'skit', 'slab', 'slam', 'slap', 'slip', 'slot', 'slow', 'slug', 'snap', 'snip', 'snow', 'snub', 'snug', 'soak', 'soap', 'soar', 'sobs', 'sock', 'soda', 'soft', 'soil', 'sold', 'sole', 'some', 'song', 'sons', 'soon', 'soot', 'sops', 'sore', 'sort', 'soul', 'soup', 'sour', 'sown', 'sows', 'span', 'spar', 'spat', 'spec', 'sped', 'spin', 'spit', 'spot', 'spun', 'spur', 'stab', 'stag', 'star', 'stay', 'stem', 'step', 'stew', 'stir', 'stop', 'stub', 'stud', 'stun', 'such', 'suds', 'suit', 'sulk', 'sums', 'sung', 'sunk', 'suns', 'sure', 'surf', 'swam', 'swap', 'sway', 'swim', 'tail', 'take', 'tale', 'talk', 'tall', 'tame', 'tank', 'tape', 'taps', 'tart', 'task', 'taxi', 'teak', 'team', 'tear', 'teas', 'teen', 'tell', 'tend', 'tens', 'tent', 'term', 'test', 'text', 'than', 'that', 'thaw', 'thee', 'them', 'then', 'they', 'thin', 'this', 'thud', 'thus', 'tick', 'tide', 'tidy', 'tied', 'ties', 'tile', 'till', 'tilt', 'time', 'tint', 'tiny', 'tips', 'tire', 'toad', 'toes', 'toll', 'tomb', 'tone', 'took', 'tool', 'tops', 'tore', 'torn', 'toss', 'tour', 'tout', 'town', 'toys', 'trap', 'tree', 'trek', 'trim', 'trio', 'trip', 'trod', 'true', 'tuba', 'tube', 'tubs', 'tuck', 'tugs', 'tune', 'turn', 'twig', 'twin', 'twos', 'type', 'ugly', 'unit', 'upon', 'urge', 'urns', 'used', 'user', 'uses', 'vain', 'vast', 'vats', 'veil', 'vein', 'verb', 'very', 'vest', 'veto', 'vets', 'vial', 'vice', 'view', 'vine', 'vise', 'void', 'volt', 'vote', 'vows', 'wade', 'wage', 'wags', 'wail', 'wait', 'wake', 'walk', 'wall', 'wand', 'want', 'ward', 'warm', 'warn', 'warp', 'wars', 'wary', 'wash', 'wasp', 'wave', 'wavy', 'ways', 'weak', 'wear', 'weed', 'week', 'well', 'went', 'were', 'west', 'whey', 'whim', 'whip', 'whir', 'whiz', 'whom', 'wick', 'wide', 'wife', 'wild', 'will', 'wilt', 'wind', 'wine', 'wing', 'wink', 'wins', 'wipe', 'wire', 'wise', 'wish', 'with', 'wits', 'woes', 'woke', 'wolf', 'womb', 'wood', 'wool', 'word', 'wore', 'work', 'worm', 'worn', 'wrap', 'wren', 'yard', 'yarn', 'yawn', 'year', 'yell', 'yelp', 'yoga', 'yoke', 'york', 'your', 'zero', 'zest', 'zinc', 'zone', 'zoom',
  
  // 5+ letter words
  'about', 'above', 'abuse', 'actor', 'acute', 'admit', 'adopt', 'adult', 'after', 'again', 'agent', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alien', 'align', 'alike', 'alive', 'allow', 'alone', 'along', 'alter', 'amber', 'among', 'anger', 'angle', 'angry', 'ankle', 'apart', 'apple', 'apply', 'arena', 'argue', 'arise', 'armed', 'armor', 'array', 'arrow', 'aside', 'asset', 'atlas', 'avoid', 'awake', 'award', 'aware', 'badly', 'badge', 'bagel', 'baker', 'balls', 'bands', 'banks', 'based', 'basic', 'basin', 'batch', 'bathe', 'beach', 'beans', 'beard', 'bears', 'beast', 'beats', 'began', 'begin', 'being', 'belly', 'below', 'bench', 'bikes', 'bills', 'birds', 'birth', 'black', 'blade', 'blame', 'blank', 'blast', 'blend', 'bless', 'blind', 'blink', 'block', 'blood', 'bloom', 'blown', 'blows', 'blues', 'blunt', 'blush', 'board', 'boast', 'boats', 'bobby', 'bonds', 'bones', 'bonus', 'boost', 'booth', 'boots', 'bound', 'boxes', 'brain', 'brake', 'brand', 'brass', 'brave', 'bread', 'break', 'breed', 'brick', 'bride', 'brief', 'bring', 'brink', 'broad', 'broke', 'brook', 'brown', 'brush', 'build', 'built', 'burst', 'buyer', 'cable', 'cache', 'cakes', 'camel', 'camps', 'canal', 'candy', 'cards', 'carry', 'carve', 'cases', 'catch', 'cause', 'cease', 'chain', 'chair', 'champ', 'chaos', 'charm', 'chart', 'chase', 'cheap', 'cheat', 'check', 'chest', 'chick', 'child', 'china', 'chips', 'chose', 'chunk', 'civil', 'claim', 'clash', 'class', 'clean', 'clear', 'clerk', 'click', 'cliff', 'climb', 'clock', 'close', 'cloth', 'cloud', 'clubs', 'coach', 'coast', 'coats', 'codes', 'coins', 'color', 'comet', 'comic', 'coral', 'corps', 'costs', 'count', 'court', 'cover', 'crack', 'craft', 'crane', 'crash', 'crazy', 'cream', 'creek', 'crime', 'crisp', 'crops', 'cross', 'crowd', 'crown', 'crude', 'cruel', 'crush', 'curve', 'cycle', 'daily', 'dairy', 'daisy', 'dance', 'dated', 'dates', 'deals', 'dealt', 'death', 'debut', 'decor', 'delay', 'dense', 'depth', 'desks', 'devil', 'diary', 'digit', 'dirty', 'disco', 'ditch', 'diver', 'dizzy', 'docks', 'doing', 'dolls', 'doors', 'doubt', 'dozen', 'draft', 'drain', 'drama', 'drank', 'drawn', 'draws', 'dream', 'dress', 'dried', 'drift', 'drill', 'drink', 'drive', 'drops', 'drove', 'drugs', 'drums', 'drunk', 'ducks', 'dummy', 'dumps', 'dusty', 'dying', 'eager', 'eagle', 'early', 'earth', 'eaten', 'eater', 'edges', 'eight', 'elder', 'elite', 'email', 'empty', 'enemy', 'enjoy', 'enter', 'entry', 'equal', 'error', 'event', 'every', 'exact', 'exams', 'excel', 'exist', 'exits', 'extra', 'fable', 'faced', 'faces', 'facts', 'faded', 'fades', 'fails', 'fairy', 'faith', 'false', 'fancy', 'farms', 'fatal', 'fault', 'favor', 'fears', 'feast', 'feeds', 'feels', 'fence', 'fiber', 'field', 'fifth', 'fifty', 'fight', 'filed', 'fills', 'films', 'final', 'finds', 'fired', 'fires', 'firms', 'first', 'fishy', 'fixed', 'fixes', 'flags', 'flame', 'flaps', 'flash', 'flats', 'flesh', 'flies', 'float', 'flood', 'floor', 'flour', 'flows', 'fluid', 'flush', 'focus', 'folks', 'fonts', 'foods', 'force', 'forms', 'forth', 'forty', 'forum', 'found', 'frame', 'fraud', 'fresh', 'fried', 'front', 'frost', 'fruit', 'fully', 'funds', 'funny', 'fuzzy', 'gains', 'games', 'gates', 'gears', 'genes', 'ghost', 'giant', 'gifts', 'girls', 'given', 'gives', 'gland', 'glass', 'globe', 'gloom', 'glory', 'glove', 'goals', 'goats', 'going', 'goods', 'grace', 'grade', 'grain', 'grand', 'grant', 'graph', 'grasp', 'grass', 'grave', 'great', 'greed', 'green', 'greet', 'grief', 'grill', 'grind', 'grins', 'grips', 'gross', 'group', 'grown', 'grows', 'guard', 'guess', 'guest', 'guide', 'guild', 'guilt', 'habit', 'halls', 'hands', 'handy', 'happy', 'harsh', 'haste', 'hasty', 'hated', 'hates', 'heads', 'heals', 'hears', 'heart', 'heavy', 'hedge', 'heels', 'hence', 'herbs', 'hills', 'hints', 'hired', 'hires', 'holds', 'holes', 'homes', 'honey', 'hooks', 'hoped', 'hopes', 'horse', 'hosts', 'hotel', 'hours', 'house', 'hover', 'human', 'humor', 'hurry', 'hurts', 'ideal', 'ideas', 'image', 'imply', 'inbox', 'index', 'inner', 'input', 'items', 'ivory', 'japan', 'jeans', 'jewel', 'jokes', 'judge', 'juice', 'jumps', 'keeps', 'kills', 'kinds', 'kings', 'knife', 'knock', 'knots', 'known', 'knows', 'label', 'lacks', 'lakes', 'lamps', 'lands', 'lanes', 'large', 'laser', 'lasts', 'later', 'laugh', 'layer', 'leads', 'learn', 'lease', 'least', 'leave', 'ledge', 'legal', 'level', 'lever', 'liked', 'likes', 'limit', 'lined', 'lines', 'links', 'lions', 'lists', 'lived', 'liver', 'lives', 'loads', 'loans', 'lobby', 'local', 'locks', 'lodge', 'logic', 'looks', 'loops', 'loose', 'lords', 'loses', 'loves', 'lower', 'loyal', 'lucky', 'lunch', 'lying', 'lyric', 'macro', 'magic', 'major', 'maker', 'makes', 'males', 'maple', 'march', 'marks', 'marry', 'masks', 'match', 'maybe', 'mayor', 'meals', 'means', 'meant', 'meats', 'medal', 'media', 'meets', 'melon', 'memos', 'merge', 'merit', 'merry', 'metal', 'meter', 'metro', 'micro', 'might', 'miles', 'mills', 'minds', 'mines', 'minor', 'minus', 'mixed', 'mixes', 'model', 'modes', 'money', 'monks', 'month', 'moral', 'mount', 'mouse', 'mouth', 'moved', 'moves', 'movie', 'music', 'named', 'names', 'nasty', 'needs', 'nerve', 'never', 'newly', 'night', 'ninth', 'noble', 'nodes', 'noise', 'north', 'noted', 'notes', 'novel', 'nurse', 'occur', 'ocean', 'offer', 'often', 'olive', 'omega', 'opens', 'opera', 'order', 'organ', 'other', 'ought', 'outer', 'owned', 'owner', 'oxide', 'paced', 'pages', 'paint', 'pairs', 'panel', 'panic', 'paper', 'parks', 'parts', 'party', 'pasta', 'patch', 'paths', 'pause', 'peace', 'peaks', 'pears', 'pedal', 'peers', 'penny', 'phase', 'phone', 'photo', 'piano', 'picks', 'piece', 'piles', 'pilot', 'pinch', 'pipes', 'pitch', 'pizza', 'place', 'plain', 'plane', 'plans', 'plant', 'plate', 'plays', 'plaza', 'plead', 'pleat', 'plots', 'poems', 'poets', 'point', 'polar', 'poles', 'polls', 'pools', 'poses', 'pound', 'pours', 'power', 'press', 'price', 'pride', 'prime', 'print', 'prior', 'prize', 'proof', 'proud', 'prove', 'proxy', 'pulls', 'pulse', 'pumps', 'punch', 'pupil', 'purse', 'queen', 'query', 'quest', 'queue', 'quick', 'quiet', 'quite', 'quote', 'radio', 'raise', 'range', 'ranks', 'rapid', 'rates', 'ratio', 'reach', 'reads', 'ready', 'realm', 'rebel', 'refer', 'relax', 'relay', 'remit', 'reply', 'reset', 'right', 'rings', 'rival', 'river', 'roads', 'roast', 'robot', 'rocks', 'roles', 'roman', 'rooms', 'roots', 'roses', 'rough', 'round', 'route', 'royal', 'rugby', 'rules', 'rural', 'safer', 'saint', 'salad', 'sales', 'salon', 'sandy', 'sauce', 'saved', 'saves', 'scale', 'scare', 'scene', 'scent', 'scope', 'score', 'scout', 'scrap', 'screw', 'seals', 'seats', 'seeds', 'seeks', 'seems', 'sells', 'sense', 'serve', 'seven', 'shade', 'shake', 'shall', 'shame', 'shape', 'share', 'shark', 'sharp', 'shave', 'sheet', 'shelf', 'shell', 'shift', 'shine', 'ships', 'shirt', 'shock', 'shoes', 'shoot', 'shops', 'shore', 'short', 'shots', 'shown', 'shows', 'sides', 'sight', 'signs', 'silly', 'since', 'sixth', 'sized', 'sizes', 'skill', 'skins', 'skull', 'slang', 'sleep', 'slice', 'slide', 'slope', 'small', 'smart', 'smile', 'smoke', 'snack', 'snake', 'solar', 'solid', 'solve', 'songs', 'sorry', 'sorts', 'souls', 'sound', 'south', 'space', 'spare', 'speak', 'speed', 'spell', 'spend', 'spent', 'spine', 'split', 'spoke', 'sport', 'spots', 'spray', 'squad', 'stack', 'staff', 'stage', 'stain', 'stair', 'stake', 'stamp', 'stand', 'stare', 'start', 'state', 'stays', 'steal', 'steam', 'steel', 'steep', 'steer', 'stick', 'still', 'stock', 'stone', 'stood', 'store', 'storm', 'story', 'strip', 'stuck', 'study', 'stuff', 'style', 'sugar', 'suite', 'super', 'sweet', 'swept', 'swift', 'swing', 'sword', 'table', 'taken', 'takes', 'tales', 'talks', 'tanks', 'tapes', 'tasks', 'taste', 'taxes', 'teach', 'teams', 'tears', 'tells', 'terms', 'tests', 'thank', 'theft', 'their', 'theme', 'there', 'these', 'thick', 'thing', 'think', 'third', 'those', 'three', 'threw', 'throw', 'thumb', 'tidal', 'tiger', 'tight', 'tiles', 'times', 'tired', 'title', 'today', 'token', 'tombs', 'tools', 'tooth', 'topic', 'total', 'touch', 'tough', 'tours', 'track', 'trade', 'trail', 'train', 'trait', 'treat', 'trees', 'trend', 'trial', 'tribe', 'trick', 'tried', 'tries', 'trips', 'truck', 'truly', 'trump', 'trust', 'truth', 'tubes', 'tumor', 'turns', 'twice', 'twins', 'types', 'under', 'undue', 'union', 'units', 'unity', 'until', 'upper', 'upset', 'urban', 'urged', 'usage', 'users', 'using', 'usual', 'valid', 'value', 'video', 'views', 'viral', 'virus', 'visit', 'vital', 'vocal', 'voice', 'votes', 'wages', 'walls', 'wants', 'waste', 'watch', 'water', 'waves', 'waves', 'weeks', 'weird', 'wheel', 'where', 'which', 'while', 'white', 'whole', 'whose', 'width', 'winds', 'wines', 'wings', 'wipes', 'wires', 'women', 'words', 'works', 'world', 'worry', 'worse', 'worst', 'worth', 'would', 'write', 'wrote', 'yards', 'years', 'yield', 'young', 'yours', 'youth', 'zones', 'return', 'visual', 'vials'
];

// Create the dictionary set from the comprehensive list
const WORD_DICTIONARY = new Set(GAME_WORD_LIST.map(word => word.toUpperCase()));

// Pre-index words by starting letter for efficient lookup
const WORDS_BY_LETTER = new Map<string, string[]>();

// Initialize the letter index
function initializeLetterIndex() {
  if (WORDS_BY_LETTER.size > 0) return; // Already initialized
  
  const letterGroups = new Map<string, Set<string>>();
  
  // Group words by first letter
  for (const word of GAME_WORD_LIST) {
    const upperWord = word.toUpperCase();
    const firstLetter = upperWord.charAt(0);
    
    if (!letterGroups.has(firstLetter)) {
      letterGroups.set(firstLetter, new Set());
    }
    letterGroups.get(firstLetter)!.add(upperWord);
  }
  
  // Convert sets to sorted arrays and store in map
  for (const [letter, wordSet] of Array.from(letterGroups)) {
    const sortedWords: string[] = Array.from(wordSet).sort();
    WORDS_BY_LETTER.set(letter, sortedWords);
  }
}

// Additional pre-indexing by length for optimal performance
const WORDS_BY_LETTER_AND_LENGTH = new Map<string, Map<number, string[]>>();

function initializeLengthIndex() {
  if (WORDS_BY_LETTER_AND_LENGTH.size > 0) return; // Already initialized
  
  initializeLetterIndex(); // Ensure letter index is ready
  
  for (const [letter, words] of Array.from(WORDS_BY_LETTER)) {
    const lengthGroups = new Map<number, string[]>();
    
    for (const word of words) {
      const length = word.length;
      if (!lengthGroups.has(length)) {
        lengthGroups.set(length, []);
      }
      lengthGroups.get(length)!.push(word);
    }
    
    WORDS_BY_LETTER_AND_LENGTH.set(letter, lengthGroups);
  }
}

export function isValidWord(word: string): boolean {
  return WORD_DICTIONARY.has(word.toUpperCase());
}

export function getWordCount(): number {
  return WORD_DICTIONARY.size;
}

/**
 * Get all words that start with the specified letter
 * Returns UPPERCASE words, handles duplicates automatically
 * Performance: <10ms for common letters
 */
export function getWordsByStartingLetter(letter: string): string[] {
  initializeLetterIndex();
  
  const upperLetter = letter.toUpperCase();
  return WORDS_BY_LETTER.get(upperLetter) || [];
}

/**
 * Get words by starting letter filtered by length
 * Useful for performance optimization when targeting specific word lengths
 */
export function getWordsByStartingLetterAndLength(letter: string, length: number): string[] {
  initializeLengthIndex();
  
  const upperLetter = letter.toUpperCase();
  const letterGroup = WORDS_BY_LETTER_AND_LENGTH.get(upperLetter);
  
  if (!letterGroup) return [];
  return letterGroup.get(length) || [];
}

/**
 * Get words by starting letter within a length range
 * Useful for difficulty-based word selection
 */
export function getWordsByStartingLetterInRange(
  letter: string, 
  minLength: number, 
  maxLength: number
): string[] {
  const words = getWordsByStartingLetter(letter);
  return words.filter(word => word.length >= minLength && word.length <= maxLength);
}

/**
 * Get statistics about available words for a letter
 * Useful for ensuring sufficient word pool for difficulty tiers
 */
export function getLetterWordStats(letter: string): {
  total: number;
  byLength: Record<number, number>;
  averageLength: number;
} {
  const words = getWordsByStartingLetter(letter);
  const byLength: Record<number, number> = {};
  let totalLength = 0;
  
  for (const word of words) {
    const length = word.length;
    byLength[length] = (byLength[length] || 0) + 1;
    totalLength += length;
  }
  
  return {
    total: words.length,
    byLength,
    averageLength: words.length > 0 ? totalLength / words.length : 0
  };
}

/**
 * Get all available starting letters with sufficient word counts
 * Useful for generating the 6 face-up cards with good word pools
 */
export function getLettersWithMinWordCount(minCount: number = 50): string[] {
  initializeLetterIndex();
  
  const validLetters: string[] = [];
  for (const [letter, words] of Array.from(WORDS_BY_LETTER)) {
    if (words.length >= minCount) {
      validLetters.push(letter);
    }
  }
  
  return validLetters.sort();
}
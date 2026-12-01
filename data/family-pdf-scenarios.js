import { dialogueWords } from "../src/dialogue-words.js?v=1.0";

// Source: 家庭亲子英语对话_每场景4句_A4打印版.pdf, cards 01–08.
// Each IPA item aligns with one whitespace-separated word in the source sentence.
const dialogues = [
  ["wake-up", "早晨起床（爸爸版）", "Getting up", "getting-up-v2.png", "阳光照进卧室", "爸爸叫孩子起床，准备去上学。", [
    ["Dad", "该起床了。", "It's time to get up.", "ɪts taɪm tə ɡet ʌp"],
    ["Child", "再睡五分钟吧。", "Five more minutes, please.", "faɪv mɔː ˈmɪnɪts pliːz"],
    ["Dad", "你得准备去上学了。", "You need to get ready for school.", "juː niːd tə ɡet ˈredi fə skuːl"],
    ["Child", "我这就起来。", "I'm getting up now.", "aɪm ˈɡetɪŋ ʌp naʊ"],
  ]],
  ["washing-up", "洗漱", "Washing up", "washing-up-soap-v1.png", "粉色香皂和泡沫", "刷牙前，孩子问爸爸牙刷放在哪里。", [
    ["Dad", "先刷牙。", "Brush your teeth first.", "brʌʃ jɔː tiːθ fɜːst"],
    ["Child", "我的牙刷在哪儿？", "Where's my toothbrush?", "weəz maɪ ˈtuːθbrʌʃ"],
    ["Dad", "在洗手池旁边。", "It's by the sink.", "ɪts baɪ ðə sɪŋk"],
    ["Child", "找到了！", "Found it!", "faʊnd ɪt"],
  ]],
  ["mealtime", "吃饭和喝水", "Mealtime", "having-a-meal-v2.png", "家里的餐桌", "晚饭好了，孩子礼貌地向爸爸要水。", [
    ["Dad", "晚饭好了。", "Dinner's ready.", "ˈdɪnəz ˈredi"],
    ["Child", "能给我点水吗？", "Can I have some water?", "kæn aɪ hæv sʌm ˈwɔːtə"],
    ["Dad", "给你。", "Here you go.", "hɪə juː ɡəʊ"],
    ["Child", "谢谢爸爸！", "Thanks, Dad!", "θæŋks dæd"],
  ]],
  ["writing-name", "亲子学习", "Writing your name", "classroom-commands-v1.png", "学习用的桌椅与黑板", "爸爸教孩子在纸上写自己的名字。", [
    ["Dad", "我们来写你的名字吧。", "Let's write your name.", "lets raɪt jɔː neɪm"],
    ["Child", "我从哪儿开始写？", "Where do I start?", "weə duː aɪ stɑːt"],
    ["Dad", "从这行开始。", "Start on this line.", "stɑːt ɒn ðɪs laɪn"],
    ["Child", "你看我写的！", "Look what I wrote!", "lʊk wɒt aɪ rəʊt"],
  ]],
  ["phonics", "英语和自然拼读", "Phonics", "classroom-commands-v1.png", "学习用的桌椅与黑板", "用 fish 练习听辨字母 F 对应的 /f/ 音。", [
    ["Dad", "字母 F 发什么音？", "What sound does F make?", "wɒt saʊnd dʌz ef meɪk"],
    ["Child", "是 /f/ 吗？", "Is it /f/?", "ɪz ɪt f"],
    ["Dad", "对，就像 fish 里的那个音。", "Yes, like in fish.", "jes laɪk ɪn fɪʃ"],
    ["Child", "Fish 是用 F 开头的！", "Fish starts with F!", "fɪʃ stɑːts wɪð ef"],
  ]],
  ["playing-blocks", "玩玩具", "Playing with blocks", "putting-toys-away-v2.png", "玩具屋里的积木和玩具箱", "孩子和爸爸一起用积木搭一座塔。", [
    ["Child", "爸爸，我们玩积木吧。", "Dad, let's play with the blocks.", "dæd lets pleɪ wɪð ðə blɒks"],
    ["Dad", "我们搭一座塔吧。", "Let's build a tower.", "lets bɪld ə ˈtaʊə"],
    ["Child", "我把这块放在最上面。", "I'll put this block on top.", "aɪl pʊt ðɪs blɒk ɒn tɒp"],
    ["Dad", "小心，塔越来越高了。", "Careful, it's getting tall!", "ˈkeəfəl ɪts ˈɡetɪŋ tɔːl"],
  ]],
  ["asking-for-help", "遇到困难", "Asking for help", "putting-toys-away-v2.png", "玩具屋里的玩具箱", "盖子卡住了，孩子请爸爸帮忙打开。", [
    ["Child", "爸爸，我不知道怎么打开这个。", "Dad, I don't know how to open this.", "dæd aɪ dəʊnt nəʊ haʊ tə ˈəʊpən ðɪs"],
    ["Dad", "我看看。", "Let me see.", "let miː siː"],
    ["Child", "盖子卡住了。", "The lid is stuck.", "ðə lɪd ɪz stʌk"],
    ["Dad", "我帮你打开。", "I'll help you open it.", "aɪl help juː ˈəʊpən ɪt"],
  ]],
  ["bedtime-story", "睡前故事", "Bedtime", "going-to-bed-v2.png", "夜晚的卧室", "爸爸和孩子挑选故事书，一起看书翻页。", [
    ["Dad", "挑一个睡前故事吧。", "Pick a bedtime story.", "pɪk ə ˈbedtaɪm ˈstɔːri"],
    ["Child", "我最喜欢这个。", "This one's my favorite.", "ðɪs wʌnz maɪ ˈfeɪvərɪt"],
    ["Dad", "来，坐我旁边。", "Come sit next to me.", "kʌm sɪt nekst tə miː"],
    ["Child", "我来翻页。", "I'll turn the pages.", "aɪl tɜːn ðə ˈpeɪdʒɪz"],
  ]],
];

const actors = Object.freeze([
  Object.freeze({ speaker: "Dad", image: "./assets/scenarios/home-dad-sprite-v4.png", label: "穿蓝色上衣的爸爸" }),
  Object.freeze({ speaker: "Child", image: "./assets/scenarios/home-brother-sprite-v3.png", label: "穿黄色上衣的哥哥" }),
]);

const additionalVocabulary = [
  ["five", "faɪv", "五"], ["more", "mɔː", "再多一些"], ["minutes", "ˈmɪnɪts", "分钟（复数）"],
  ["need", "niːd", "需要"], ["ready", "ˈredi", "准备好的"], ["school", "skuːl", "学校"],
  ["getting", "ˈɡetɪŋ", "正在（getting up 表示正在起床）"], ["now", "naʊ", "现在"],
  ["brush", "brʌʃ", "刷"], ["teeth", "tiːθ", "牙齿（复数）"], ["first", "fɜːst", "先；首先"],
  ["toothbrush", "ˈtuːθbrʌʃ", "牙刷"], ["by", "baɪ", "在……旁边"], ["sink", "sɪŋk", "洗手池"],
  ["found", "faʊnd", "找到了（find 的过去式）"], ["dinner", "ˈdɪnə", "晚饭"], ["thanks", "θæŋks", "谢谢"], ["dad", "dæd", "爸爸"],
  ["write", "raɪt", "写"], ["start", "stɑːt", "开始"], ["on", "ɒn", "在……上"], ["line", "laɪn", "行；线"], ["wrote", "rəʊt", "写了（write 的过去式）"],
  ["sound", "saʊnd", "声音；读音"], ["f", "ef", "字母 F（字母名）"], ["make", "meɪk", "发出；制作"],
  ["like", "laɪk", "像；类似"], ["fish", "fɪʃ", "鱼"], ["starts", "stɑːts", "开始（starts with 表示以……开头）"], ["with", "wɪð", "和；用"],
  ["play", "pleɪ", "玩"], ["blocks", "blɒks", "积木（复数）"], ["build", "bɪld", "搭建"], ["tower", "ˈtaʊə", "塔"],
  ["will", "wɪl", "将要；会"], ["block", "blɒk", "一块积木"], ["top", "tɒp", "顶部"],
  ["careful", "ˈkeəfəl", "小心"], ["tall", "tɔːl", "高的"], ["not", "nɒt", "不"], ["know", "nəʊ", "知道"],
  ["open", "ˈəʊpən", "打开"], ["me", "miː", "我（宾格）"], ["see", "siː", "看"], ["lid", "lɪd", "盖子"],
  ["stuck", "stʌk", "卡住的"], ["help", "help", "帮助"], ["pick", "pɪk", "挑选"], ["bedtime", "ˈbedtaɪm", "睡觉时间"],
  ["story", "ˈstɔːri", "故事"], ["one", "wʌn", "一个（可指代同类事物）"], ["favorite", "ˈfeɪvərɪt", "最喜欢的事物"],
  ["come", "kʌm", "来"], ["next", "nekst", "旁边（next to 表示在……旁边）"], ["turn", "tɜːn", "转动；翻（页）"], ["pages", "ˈpeɪdʒɪz", "页（复数）"],
];

export function buildFamilyPdfScenarios(earlierScenarios) {
  const vocabulary = new Map();
  for (const scene of earlierScenarios) {
    for (const entry of scene.vocabulary) if (!vocabulary.has(entry.word)) vocabulary.set(entry.word, entry);
  }
  for (const [word, ipa, chinese] of additionalVocabulary) {
    vocabulary.set(word, Object.freeze({ word, phonetic: `/${ipa}/`, chinese }));
  }

  return dialogues.map(([slug, chineseTitle, englishTitle, background, imageAlt, description, rows], index) => {
    const id = `family-${slug}`;
    const lines = Object.freeze(rows.map(([speaker, chinese, text, ipa], lineIndex) => {
      const sounds = ipa.split(" ");
      const tokens = text.split(" ").map((word, tokenIndex) => Object.freeze({ text: word, phonetic: `/${sounds[tokenIndex]}/` }));
      return Object.freeze({ id: `${id}-${lineIndex + 1}`, speaker, chinese, text, phonetic: `/${ipa}/`, tokens: Object.freeze(tokens) });
    }));
    const words = dialogueWords(lines.map(line => line.text).join(" "));
    return Object.freeze({
      id, number: earlierScenarios.length + index + 1, chineseTitle, englishTitle, description, lines, actors, imageAlt,
      image: `./assets/scenarios/${background}`,
      completionText: `你已经完成“${chineseTitle}”的四句对话。`,
      practice: Object.freeze(lines.map((line, lineIndex) => Object.freeze({
        id: `${line.id}-practice`, promptId: line.id, answerId: line.id,
        optionIds: Object.freeze([line.id, lines[(lineIndex + 1) % lines.length].id, lines[(lineIndex + 2) % lines.length].id]),
      }))),
      vocabulary: Object.freeze(words.map(word => {
        if (!vocabulary.has(word)) throw new Error(`Missing dialogue vocabulary: ${id}/${word}`);
        return vocabulary.get(word);
      })),
    });
  });
}

// Language switching (English <-> 中文)
// Elements with data-i18n="key" get their content swapped; textareas use data-i18n-placeholder.
// English text comes straight from index.html, so only Chinese is written here.

const translations = {
  zh: {
    page_title: "城市回声：2000年代档案",

    icon_about: "关于",
    icon_mall: "商场",
    icon_school: "学校",
    icon_street: "街道",
    icon_park: "公园",
    icon_home: "家",
    icon_transportation: "交通",
    icon_memories: "回忆",

    win_about: "简介",
    win_mall: "商场",
    win_school: "学校",
    win_street: "街道",
    win_park: "公园",
    win_home: "家",
    win_transportation: "交通",
    win_memories: "回忆",

    tab_ambience: "氛围",
    tab_impression: "印象",
    tab_memory: "记忆",
    tab_fragment: "碎片",

    all_memories: "所有已保存的回忆：",
    no_memories: "还没有保存的回忆。",
    saved_alert: "你的记忆已保存在本地 ✨",
    add_photo: "📷 添加图片",
    remove_photo: "移除",
    storage_full: "浏览器存储空间已满，这张图片存不下了。试试换一张小一点的图片。",

    welcome_title: "欢迎回来",
    welcome_pov: "POV：你刚刚双击打开了一个来自 2000 年代的记忆文件夹。",
    welcome_back: "欢迎回到 Z 世代！！",
    welcome_loading: "系统提示：正在加载记忆……",
    welcome_enter: "进入",

    about_text: "这个项目是一份私人档案，记录了 2000 至 2010 年间正在消失的城市记忆——透过我的家乡成都那些渐渐淡去的声音与画面去追溯。借由真实的家庭照片、环境录音和街头碎片，我重新拼凑出那些曾经定义我日常节奏的、平凡而美好的本地生活。<br><br>从商场到校园，从公园到公共交通，每一个部分都保存着现代生活在全球化标准化进程中的一个角落。这个网站不是一种批判，而是一次非常温柔、轻缓的回忆。<br><br>在一个连记忆都被外包给数据的时代，City Echo 想问：我们还能听见那座养育了我们的城市吗？",

    leave_memory: "在这里留下你自己的记忆——任何你关于这个地方的回忆：一个念头、一种感觉、一种气味、一个画面。",
    memory_placeholder: "在这里留下你的记忆",
    submit: "提交",

    mall_1: "闭上眼睛。你还记得哪家店最亮吗？",
    mall_2: "在城市改造之前，红色的出租车像糖果一样在骡马市街头跳舞。<br>我记得那时的天空总是很蓝，街上满是嗡嗡的声响。",
    mall_date: "2008年8月",
    mall_3: "姐姐总带我去商场里坐那个会转圈的儿童摇摇车。我们在里面摇摇晃晃，伴着一首又响又滑稽的曲子。那个角落现在是一家星巴克。",
    mall_4: "是谁决定一座城市的记忆何时该退场？曾经为孩子们建造的空间，已被算法驱动的店面取代。就连那些为了快乐而存在的角落也不复存在。<br>我们还有选择怀旧的权利吗？",

    school_1: "闭上眼睛。只靠聆听，你能回到那间教室吗？",
    school_2: "在网课成为常态之前，我们安静地坐在教室里那台发着光的电视下面。后排有人在喝热牛奶，角落里的旧饮水机嗡嗡作响。",
    school_date: "2008年10月",
    school_3: "那时在幼儿园，红格子校服、早晨的广播——它们交织成一段朦胧却鲜活的童年记忆。如今，那些声音和画面正慢慢消失，只存在于老照片里。",
    school_4: "是谁决定童年的声音变得无关紧要？那曾经响彻操场的铃声，如今只是某人档案里一个静音的文件。我们曾大声朗读课文，背着书包追逐初升的太阳。但那份节奏已经不在了。<br>是我们忘记了，还是有人让我们忘记？",

    street_1: "闭上眼睛。一声自行车铃响——你是否回到了那个老路口？",
    street_2: "我仍记得正午路口的炎热。摩托车像昆虫一样嗡嗡作响，塑料伞在人们头顶绽开。噪音、气味和汗水——这些曾是一座城市的节奏。",
    street_date: "2007年6月",
    street_3: "爸爸在池塘边把我高高举起，我们一起转头望向一辆呼啸而过的摩托车。那短短的一秒——引擎的轰鸣、水面上的阳光、我晃来晃去的小凉鞋——成了我记忆中的一帧定格。如今，街道显得安静了些，不是因为噪音消失了，而是因为我们和它渐行渐远。",
    street_4: "是谁决定街头的声音不再重要？自行车铃、小贩的吆喝、磁带里的歌曲，曾像心跳一样充满大街小巷。如今它们被光洁的玻璃和柔和的流行音乐取代。<br>是城市变了，还是我们任由它被改变？",

    park_1: "闭上眼睛。咬一口苹果的清脆声，能把你带回公园的长椅吗？",
    park_2: "在游乐场变成封闭区域或消失在蓝图里之前，我们追逐影子，光着脚踩水。谁家的奶奶坐在长椅上削水果，笑声在树间回荡。",
    park_date: "2009年4月",
    park_3: "那时的公园里，柳树的树冠、泥泞的水洼、还没盖完的高楼，都闪烁着阳光和笑声。它并不是通常意义上的美，但它是属于我们的。如今，那些色彩和角落只留存在模糊的冲印照片里。",
    park_4: "是谁决定水洼和石子小路变得过时？光脚孩子的尖叫、塑料盆的碰撞声、知了的鸣叫，曾像一首夏日交响曲一样充满公园。如今，这些质感被健身步道和企业标识抹平。<br>是公园长大了，还是我们忘了怎么玩？",

    home_1: "闭上眼睛。你能循着热油滋滋的声音找到回家的路吗？",
    home_2: "在厨房变得光洁而安静之前，我们光脚站在冰凉的瓷砖上，听着蒜末在油里滋滋作响。有人在红色的盆里洗菜，电饭煲像背景音乐一样嘶嘶作响。",
    home_date: "2007年11月",
    home_3: "那时在家里，走调的音符、掉了漆的琴凳、还有姐姐认真的脸，让整个房间充满温暖。那不是完美的旋律，但它是属于我们的。如今，那声音只留在家庭录像和安静的记忆里。",
    home_4: "是谁决定家的声音变得无关紧要？童年钢琴笨拙的音符、电饭煲的嘶嘶声、拖鞋在瓷砖上的沙沙声——它们曾填满每一个角落。如今，我们远隔重洋，房子大多数日子都很安静。<br>是我们长大了，还是家学会了忘记我们？",

    transportation_1: "闭上眼睛。你听到硬币叮当、引擎嗡鸣和人们的交谈声了吗？",
    transportation_2: "座椅裂开了，广告贴纸在剥落，司机轻轻地敲着方向盘打节拍。公交车裹着尘土和清晨的阳光驶来。",
    transportation_date: "2010年9月",
    transportation_3: "那时在车里，我抱着一个蛋糕盒蜷缩着，被路途的摇晃和前座轻声的交谈哄得昏昏欲睡。那不是什么特别的旅程，但让人感到安心。如今，那份温暖只在梦里回来。",
    transportation_4: "是谁决定交通的声音变成背景噪音？塑料座椅、吱吱作响的车窗、引擎的嗡鸣和收音机的沙沙声——它们曾定义我们回家的路。无论是在后座睡着，还是把硬币塞进公交投币箱，那些声音都曾像摇篮一样守护着我们的童年。如今，引擎更安静，路线更顺畅，但总觉得少了些什么。<br>我们是到达了新的地方，还是把什么留在了身后？"
  },

  // English strings that only exist in JavaScript (not in index.html)
  en: {
    no_memories: "No memories saved yet.",
    saved_alert: "Your memory has been saved locally ✨",
    storage_full: "Your browser's storage is full, so this photo couldn't be saved. Try a smaller one."
  }
};

let currentLang = localStorage.getItem("city-echo-lang") || "zh";
const originalEnglish = {};

// Look up a string in the current language (falls back to English)
function t(key) {
  if (currentLang === "zh" && translations.zh[key]) return translations.zh[key];
  return translations.en[key] || originalEnglish[key] || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("city-echo-lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (!(key in originalEnglish)) originalEnglish[key] = el.innerHTML;
    el.innerHTML = lang === "zh" && translations.zh[key] ? translations.zh[key] : originalEnglish[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = "ph_" + el.dataset.i18nPlaceholder;
    if (!(key in originalEnglish)) originalEnglish[key] = el.placeholder;
    el.placeholder = lang === "zh" ? translations.zh[el.dataset.i18nPlaceholder] : originalEnglish[key];
  });

  if (!("page_title" in originalEnglish)) originalEnglish.page_title = document.title;
  document.title = lang === "zh" ? translations.zh.page_title : originalEnglish.page_title;

  // The button shows the language you can switch TO
  document.getElementById("lang-toggle").textContent = lang === "zh" ? "EN" : "中文";

  // Refresh the memory wall if it's open so headings match the language
  const wall = document.getElementById("memory-wall-window");
  if (wall && wall.style.display === "block" && typeof renderMemoryList === "function") {
    renderMemoryList();
  }
}

function toggleLanguage() {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
}

document.addEventListener("DOMContentLoaded", () => applyLanguage(currentLang));

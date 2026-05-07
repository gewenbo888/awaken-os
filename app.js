// ============ i18n + theme ============
const root = document.documentElement;
const LANG_KEY = "ao-lang";
const THEME_KEY = "ao-theme";

function applyLang(lang) {
  root.setAttribute("data-lang", lang);
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.langSet === lang);
  });
  document.querySelectorAll("[data-en-placeholder]").forEach(el => {
    el.placeholder = el.getAttribute(`data-${lang}-placeholder`) || el.placeholder;
  });
  try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
}
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  document.querySelectorAll(".theme-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.themeSet === theme);
  });
  try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
}
const initLang = (() => {
  try { const s = localStorage.getItem(LANG_KEY); if (s) return s; } catch (_) {}
  return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
})();
applyLang(initLang);
applyTheme(localStorage.getItem(THEME_KEY) || "dark");

document.querySelectorAll(".lang-toggle button").forEach(btn =>
  btn.addEventListener("click", () => applyLang(btn.dataset.langSet)));
document.querySelectorAll(".theme-toggle button").forEach(btn =>
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeSet)));

// ============ Self-Awareness layer detail ============
const LAYERS = {
  behavior: {
    en: "Start here because it's verifiable. What did you actually do today? Not what you intended, not what you'd say in an interview. The next five layers are interpretations of <em>this</em> data.",
    zh: "从这里开始，因为它是<em>可验证</em>的。你今天<em>真的</em>做了什么？不是你打算做的，也不是面试里会说的。后面五层都是对<em>这一层</em>数据的解释。"
  },
  thought: {
    en: "Thoughts are mostly recycled — the same five sentences in different costumes. Catch the recurring sentences without arguing with them. Their <em>shape</em> tells you more than their content.",
    zh: "想法多半是回收的 —— 同样五句话穿着不同的衣服。先抓那些反复出现的句子，但不要和它们辩论。它们的<em>形状</em>比内容更能告诉你东西。"
  },
  emotion: {
    en: "Emotion shows up before language. By the time you have a thought about it, the body has already voted. Slow down enough to feel the vote — that's the part that's been hidden.",
    zh: "情绪先于语言出现。你"想到它"的时候，身体已经投过票了。把速度放慢到能感受到那一票 —— 被藏起来的，正是这一层。"
  },
  motivation: {
    en: "Below feeling is direction: what pulls you toward, what pushes you away. The answers are uncomfortable, which is why most people don't look. The discomfort is the signal you're close.",
    zh: "感受之下是<em>方向</em>：什么把你拉过去，什么把你推开。答案令人不适，所以多数人不看。那份不适，就是你接近真相的信号。"
  },
  belief: {
    en: "Beliefs are the bedrock the rest sits on. Most beliefs you hold most strongly were installed before you could vote on them. The freedom is in noticing they are <em>installed</em>, not eternal.",
    zh: "信念是其他层级所站的基岩。你最坚定的那些信念，多半在你能"投票"之前就被安装好了。自由就在于看见它们是<em>被安装的</em>，而不是永恒的。"
  },
  identity: {
    en: "The story you take as 'who I am'. It feels like the truth, but it's actually a lens. The lens shapes what evidence you let in. Identity grows when you can hold the lens lightly enough to clean it.",
    zh: "你当作"我是谁"的那个故事。它感觉像真相，其实是一面镜片。镜片决定你让哪些证据进来。当你能<em>轻轻地</em>拿着这面镜片，并把它擦一擦，身份就开始成长。"
  }
};

function selectLayer(key) {
  document.querySelectorAll("#awareness .layer").forEach(l =>
    l.classList.toggle("active", l.dataset.layer === key));
  const d = LAYERS[key];
  document.getElementById("layer-detail").innerHTML = `
    <p>
      <span lang="en">${d.en}</span>
      <span lang="zh">${d.zh}</span>
    </p>
  `;
}
selectLayer("behavior");
document.querySelectorAll("#awareness .layer").forEach(l => {
  l.addEventListener("click", () => selectLayer(l.dataset.layer));
});

// ============ Reflection prompts ============
const PROMPTS = [
  {
    en: "What is something true about you that you are pretending not to know?",
    zh: "关于你自己，有什么"已经是真的"，但你在假装不知道？",
    tags_en: ["awareness", "honesty"], tags_zh: ["觉察", "诚实"]
  },
  {
    en: "Where in your life are you waiting for permission?",
    zh: "你的生活里，你<em>在等什么人允许你</em>？",
    tags_en: ["agency"], tags_zh: ["能动性"]
  },
  {
    en: "If you removed the pressure to be productive today, what would you actually want to do?",
    zh: "如果今天没有"必须有产出"的压力，你真正想做的是什么？",
    tags_en: ["motivation"], tags_zh: ["动机"]
  },
  {
    en: "What recurring sentence do you say to yourself that probably isn't true?",
    zh: "有哪一句你反复对自己说的话，其实多半不是真的？",
    tags_en: ["thought patterns"], tags_zh: ["思维模式"]
  },
  {
    en: "When was the last time you changed your mind about something important? What changed it?",
    zh: "上一次你对一件重要的事改变看法是什么时候？是什么让它改变的？",
    tags_en: ["epistemic"], tags_zh: ["认知"]
  },
  {
    en: "What would you do if you weren't trying to be someone you're not?",
    zh: "如果你不再试图成为某个"不是你"的人，你会做什么？",
    tags_en: ["identity"], tags_zh: ["身份"]
  },
  {
    en: "What are you afraid would happen if you actually rested?",
    zh: "你害怕"如果真的休息了，会发生什么"？",
    tags_en: ["fear", "rest"], tags_zh: ["恐惧", "休息"]
  },
  {
    en: "Whose approval are you optimizing for that you've never named out loud?",
    zh: "你正在优化谁的认可？那个名字你从未大声说出过。",
    tags_en: ["motivation", "social"], tags_zh: ["动机", "社会"]
  },
  {
    en: "If you wrote down what you actually believe — not what's safe to say — how different would it be?",
    zh: "如果你写下你<em>真正</em>相信的东西，而不是"说出来安全"的那些，它会有多不同？",
    tags_en: ["belief"], tags_zh: ["信念"]
  },
  {
    en: "What does your calendar say is most important to you? Does it match what you'd <em>say</em> is most important?",
    zh: "你的日历显示什么对你最重要？这和你"嘴上说"最重要的事一致吗？",
    tags_en: ["alignment"], tags_zh: ["一致性"]
  },
  {
    en: "Who are you when no one is watching, and no algorithm is rewarding you?",
    zh: "没人在看，也没有算法奖励你的时候 —— 你是谁？",
    tags_en: ["identity"], tags_zh: ["身份"]
  },
  {
    en: "What kind of mistake have you been refusing to make for so long that not making it is now its own mistake?",
    zh: "有什么错你拒绝了太久，以至于"不犯它"本身已经成了一个错？",
    tags_en: ["risk", "growth"], tags_zh: ["风险", "成长"]
  }
];

let lastIdx = -1;
function nextPrompt() {
  let i = Math.floor(Math.random() * PROMPTS.length);
  if (i === lastIdx) i = (i + 1) % PROMPTS.length;
  lastIdx = i;
  const p = PROMPTS[i];
  document.getElementById("prompt-box").innerHTML =
    `<span lang="en">${p.en}</span><span lang="zh">${p.zh}</span>`;
  document.getElementById("prompt-meta").innerHTML =
    p.tags_en.map((t, j) =>
      `<span class="pip"><span lang="en">${t}</span><span lang="zh">${p.tags_zh[j]}</span></span>`
    ).join("");
}
nextPrompt();
document.getElementById("shuffle-btn").addEventListener("click", nextPrompt);

// ============ Coach / Growth Guide ============
const COACH = {
  stuck: {
    q: { en: "I feel stuck and can't tell why.", zh: "我感觉卡住了，又说不清为什么。" },
    a: {
      en: [
        "<strong>Stuck is information, not a verdict.</strong> The system is choosing not to move. Almost always there's a reason — usually one of three.",
        "<div class='quoted'>One: a value conflict — moving in any direction violates something you care about. The trouble isn't motivation; it's that two important things can't both win.</div>",
        "<div class='quoted'>Two: an unprocessed cost — moving forward means accepting that something is over (a relationship, an identity, a path). The body refuses until it's mourned.</div>",
        "<div class='quoted'>Three: insufficient information — you actually don't have what you need to choose well, and 'stuck' is honest. The work is gathering, not pushing.</div>",
        "<strong>Question:</strong> if I told you which of the three it was, which one would you not be surprised to hear?"
      ],
      zh: [
        "<strong>卡住是信息，不是判决。</strong>系统在主动选择不动。几乎总有原因 —— 通常是三种之一。",
        "<div class='quoted'>一：价值冲突 —— 朝任何方向移动，都会违背你在乎的某个东西。问题不在"动力"，而在两件重要的事不能同时赢。</div>",
        "<div class='quoted'>二：未处理的代价 —— 向前走意味着承认某样东西已经结束（一段关系、一个身份、一条路）。身体在它被哀悼之前不会同意。</div>",
        "<div class='quoted'>三：信息不足 —— 你其实还没有足够的信息去做好选择，"卡住"是诚实的。功课是收集，不是推。</div>",
        "<strong>问题：</strong>如果我现在告诉你是这三种里的哪一种，你会"听到不惊讶"的，是哪一种？"
      ]
    }
  },
  purpose: {
    q: { en: "What is my real direction?", zh: "我真正的方向是什么？" },
    a: {
      en: [
        "<strong>Direction isn't found by asking 'what is my purpose?'</strong> That question is too big and too clean. It's a question you grow up to, not a question you start with.",
        "<div class='quoted'>Better: 'In what conditions do I feel most awake — and how often am I in those conditions?'</div>",
        "<div class='quoted'>Better: 'When I read the obituaries of strangers, whose life makes me feel a small ache of recognition?'</div>",
        "<div class='quoted'>Better: 'What kind of work would I do for free for ten years if I could afford to?'</div>",
        "<strong>You don't have to answer all three.</strong> Pick one, and write three sentences — not three paragraphs. Let the smallness of the answer be the answer for now."
      ],
      zh: [
        "<strong>方向不是靠"我的人生目的是什么"找到的。</strong>这个问题太大、太干净。它是一个你"长成它"的问题，不是一个你"从它开始"的问题。",
        "<div class='quoted'>更好：在什么条件下我感觉最清醒 —— 我多久才在这些条件里？</div>",
        "<div class='quoted'>更好：当我读陌生人的讣告时，谁的一生让我心里泛起一点"我认出来了"的疼？</div>",
        "<div class='quoted'>更好：如果钱不是问题，有什么工作我愿意免费做十年？</div>",
        "<strong>你不必三个都答。</strong>挑一个，用三句话写下回答 —— 不是三段。让答案的"小"，先成为现在的答案。"
      ]
    }
  },
  discipline: {
    q: { en: "Why can't I keep good habits?", zh: "为什么我守不住好习惯？" },
    a: {
      en: [
        "<strong>Most 'failed habit' stories are mis-named.</strong> The habit didn't fail; the design did. Almost always one of these is missing:",
        "<div class='quoted'>An <em>obvious</em> cue tied to something already in your day — not a vague 'I'll do it later'.</div>",
        "<div class='quoted'>A <em>small enough</em> first action that even your worst day-self would do it. Two minutes, not thirty.</div>",
        "<div class='quoted'>An <em>environment</em> where the right action is the path of least resistance and the wrong action has friction.</div>",
        "<strong>Question:</strong> for the habit you're trying to keep, which of those three is currently weakest? Fix only that one this week. Not all three. One.</strong>"
      ],
      zh: [
        "<strong>多数"习惯失败"的故事都叫错了名字。</strong>失败的不是习惯，是设计。下面三件事里几乎总有一件不到位：",
        "<div class='quoted'>一个<em>明显的</em>线索，挂在你一天里已经存在的事上 —— 而不是含糊的"待会儿再做"。</div>",
        "<div class='quoted'>一个<em>足够小</em>的第一步，连你最糟糕那天的自己都会做。两分钟，不是三十分钟。</div>",
        "<div class='quoted'>一个<em>环境</em>，在那里正确的动作是阻力最小的路径，错误的动作反而需要摩擦。</div>",
        "<strong>问题：</strong>对你正想保持的那个习惯，这三个里现在最弱的是哪一个？这一周只修这一个 —— 不是三个，<em>一个</em>。"
      ]
    }
  },
  impostor: {
    q: { en: "I feel like a fraud.", zh: "我感觉自己是个骗子。" },
    a: {
      en: [
        "<strong>Impostor feeling is information about your <em>map</em>, not your <em>territory</em>.</strong> It almost always shows up when capability has grown faster than self-image. The new you outran the picture you have of yourself.",
        "<div class='quoted'>Counter-evidence: list three things you can now do easily that would have terrified you three years ago. The list is data your map hasn't absorbed yet.</div>",
        "<strong>Reframe:</strong> the question isn't 'am I a fraud?' — that's the loop the feeling lives in. The question is: 'what would the kind of person I'm <em>becoming</em> do here?' Then do that, especially when it feels like impersonation. The first hour of <em>being</em> always feels like <em>pretending</em>."
      ],
      zh: [
        "<strong>"骗子感"是关于你<em>地图</em>的信息，不是你<em>地形</em>的信息。</strong>它几乎总在能力比自我形象长得快的时候出现。新的你跑赢了你脑子里那张关于自己的画像。",
        "<div class='quoted'>反证：列出三件你现在能轻松做的事，是三年前会让你害怕的。这份清单，是你的"地图"还没吸收的数据。</div>",
        "<strong>换个问法：</strong>问题不是"我是不是骗子" —— 那是这感觉所住的回路。问题是："我正在<em>成为</em>的那种人，在这里会怎么做？" 然后就那样做，尤其是它感觉像"在装"的时候。"是"的第一个小时，几乎总是感觉像"装"。"
      ]
    }
  },
  "fear-of-change": {
    q: { en: "I want to change but I'm scared.", zh: "我想改变，但我害怕。" },
    a: {
      en: [
        "<strong>The fear is rational.</strong> Real change involves a small death — the part of you that fits the old life has to be allowed to end. Most resistance to change isn't about the future; it's about that ending.",
        "<div class='quoted'>Ask: 'who would I be if this changed?' Then: 'what about that version of me am I afraid of?'</div>",
        "<div class='quoted'>Often the fear isn't of failure — it's of <em>succeeding</em> and finding out the old story was protecting you from something.</div>",
        "<strong>Move smaller than you think you need to.</strong> Don't decide the whole shape of the new life this week. Take one step that's reversible, and pay attention to what changes inside you. Most of the data you need is downstream of the first step, not upstream."
      ],
      zh: [
        "<strong>这个害怕是合理的。</strong>真正的改变里包含一次小小的死亡 —— 那个适配旧生活的"你"必须被允许结束。多数对改变的抗拒，不是关于未来，是关于那个结束。",
        "<div class='quoted'>问："如果这件事真的变了，我会是谁？"再问："那个版本的我，让我害怕的是什么？"</div>",
        "<div class='quoted'>很多时候，害怕的不是失败 —— 是<em>成功</em>之后发现，原来旧的故事曾经在保护你不去面对某件事。</div>",
        "<strong>把第一步走得比你以为需要的还要小。</strong>不要这一周就决定新生活的整体形状。走一步可以撤回的，并注意你内在有什么变化。你需要的多数信息，<em>在第一步之后才出现</em>，而不是之前。"
      ]
    }
  }
};

const stream = document.getElementById("coach-stream");
function pushMsg(role, en, zh) {
  const msg = document.createElement("div");
  msg.className = "msg" + (role === "user" ? " user" : "");
  msg.innerHTML = `
    <div class="role">${role === "user"
      ? '<span lang="en">You</span><span lang="zh">你</span>'
      : '<span lang="en">Guide</span><span lang="zh">引导</span>'}</div>
    <div class="bubble">
      <div lang="en">${en}</div>
      <div lang="zh">${zh}</div>
    </div>
  `;
  stream.appendChild(msg);
  stream.scrollTo({ top: stream.scrollHeight, behavior: "smooth" });
}
function answer(key) {
  const item = COACH[key];
  if (!item) return;
  pushMsg("user", item.q.en, item.q.zh);
  setTimeout(() => {
    const wrap = arr => arr.map(p => p.startsWith("<div") ? p : `<p>${p}</p>`).join("");
    pushMsg("guide", wrap(item.a.en), wrap(item.a.zh));
  }, 320);
}
document.querySelectorAll(".coach-pill").forEach(p =>
  p.addEventListener("click", () => answer(p.dataset.q)));

document.getElementById("coach-send").addEventListener("click", sendCustom);
document.getElementById("coach-input").addEventListener("keydown", e => {
  if (e.key === "Enter") sendCustom();
});
function sendCustom() {
  const input = document.getElementById("coach-input");
  const text = input.value.trim();
  if (!text) return;
  pushMsg("user", text, text);
  input.value = "";
  const t = text.toLowerCase();
  let key = null;
  if (/(stuck|paralys|frozen|can't move|can't decide)/.test(t) || /卡住|动不了|停滞|裹足/.test(text)) key = "stuck";
  else if (/(purpose|meaning|direction|why am i|life direction)/.test(t) || /意义|目的|方向|为什么|意义感/.test(text)) key = "purpose";
  else if (/(discipline|habit|consist|willpower|stick to)/.test(t) || /自律|习惯|坚持|意志力/.test(text)) key = "discipline";
  else if (/(impostor|fraud|don't deserve|fake|undeserv)/.test(t) || /冒充|骗子|配不上|装/.test(text)) key = "impostor";
  else if (/(scared|afraid|fear.*change|terrified)/.test(t) || /害怕|恐惧|怕改变/.test(text)) key = "fear-of-change";

  if (key) {
    setTimeout(() => {
      const item = COACH[key];
      const wrap = arr => arr.map(p => p.startsWith("<div") ? p : `<p>${p}</p>`).join("");
      pushMsg("guide", wrap(item.a.en), wrap(item.a.zh));
    }, 320);
  } else {
    setTimeout(() => {
      pushMsg("guide",
        "<p>I'd like to give you something more useful than a generic answer. Tell me one specific moment from this week — not a summary, an actual scene — where this showed up. <strong>Patterns hide in scenes, not summaries.</strong></p>",
        "<p>我想给你一个比"通用回答"更有用的东西。给我这一周里一个<em>具体</em>的瞬间 —— 不是总结，是一个真实的场景 —— 这件事在哪里冒了出来。<strong>模式藏在场景里，而不是总结里。</strong></p>"
      );
    }, 320);
  }
}

// ============ Reveal on scroll ============
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".section-head, .model-card, .social-card, .depth-item, .order-card, .layer, .zone-row, .dash-cell").forEach(el => {
  el.classList.add("fade-in");
  io.observe(el);
});

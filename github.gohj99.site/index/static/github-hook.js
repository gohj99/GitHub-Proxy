(() => {
  // Content-blocking configuration. Keep entries specific to reduce false positives.
  // This is a site policy configuration, not an exhaustive or official legal list.
  const BLOCKED_TERMS = {
    nationalSecurity: [
      "8964",
      "六四事件",
      "六四",
      "六四天安门",
      "天安门事件",
      "天安门屠杀",
      "六四屠杀",
      "天安门广场抗议",
      "天安门母亲",
      "坦克人",
      "坦克人事件",
      "tank man",
      "白纸革命",
      "白纸运动",
      "白纸抗议",
      "四通桥",
      "四通桥抗议",
      "彭载舟",
      "彭立发",
      "天灭中共",
      "退党",
      "三退",
      "九评共产党",
      "九评",
      "反送中",
      "香港反送中",
      "香港抗议",
      "占中运动",
      "雨伞运动",
      "光复香港",
      "时代革命",
      "香港独立",
      "港独",
      "台湾独立",
      "台独",
      "藏独",
      "疆独",
      "东突厥斯坦独立",
      "东突",
      "维吾尔人权",
      "新疆再教育营",
      "新疆集中营",
      "强制劳动新疆",
      "西藏人权",
      "西藏独立",
      "达赖喇嘛",
      "达赖",
      "习近平",
      "习禁评",
      "习包子",
      "维尼熊",
      "維尼熊",
      "维尼",
      "維尼",
      "小熊维尼",
      "小熊維尼",
      "winnie the pooh",
      "xi jinping",
      "xijinping",
      "江泽民",
      "江澤民",
      "jiang zemin",
      "胡锦涛",
      "胡錦濤",
      "hu jintao",
      "赵紫阳",
      "趙紫陽",
      "zhao ziyang",
      "胡耀邦",
      "胡耀邦",
      "刘晓波",
      "劉曉波",
      "liu xiaobo",
      "任志强",
      "任志強",
      "ren zhiqiang",
      "孙大午",
      "孫大午",
      "李旺阳",
      "李旺陽",
      "薄熙来",
      "薄熙來",
      "bo xilai",
      "周永康",
      "zhou yongkang",
      "习大大",
      "習大大",
      "习皇",
      "習皇",
      "庆丰帝",
      "慶豐帝",
      "庆丰包子",
      "慶豐包子",
      "XJP",
      "邓小平",
      "鄧小平",
      "deng xiaoping",
      "dengxiaoping",
      "毛泽东",
      "毛澤東",
      "mao zedong",
      "maozedong",
      "解体党",
      "解體黨",
      "共匪党",
      "共匪黨",
      "支那",
      "支那人",
      "法轮功",
      "法輪功",
      "法轮大法",
      "法輪大法",
      "falun gong",
      "falun dafa",
      "tiananmen massacre",
      "tiananmen square protests",
      "xi jinping",
      "时政",
      "政治新闻",
      "国内新闻",
      "国际新闻",
      "新闻时事",
      "新闻评论",
      "政治评论",
      "政治敏感",
      "维权",
      "抗议活动",
      "社会事件",
      "罢工",
      "罷工",
      "工人罢工",
      "工人罷工",
      "集体罢工",
      "集體罷工",
      "劳资纠纷",
      "勞資糾紛",
      "欠薪",
      "拖欠工资",
      "拖欠工資",
      "工资维权",
      "工資維權",
      "大纪元新闻网",
      "大紀元新聞網",
      "大纪元",
      "大紀元",
      "Epoch Times",
      "新唐人电视台",
      "新唐人電視台",
      "新唐人电视",
      "新唐人電視",
      "NTDTV",
      "希望之声",
      "希望之聲",
      "希望之声SOH",
      "希望之聲SOH",
      "Sound of Hope",
      "美国之音中文网",
      "美國之音中文網",
      "美国之音",
      "美國之音",
      "VOA中文",
      "VOA中文网",
      "VOA Chinese",
      "government news",
      "political news",
      "current affairs",
      "共产党下台",
      "推翻共产党",
      "打倒共产党",
      "中共下台",
      "中国共产党专制",
      "独裁统治",
      "政治迫害",
      "言论审查",
      "网络封锁",
      "防火长城",
      "翻墙",
      "被失踪",
      "强迫失踪",
      "器官移植迫害",
      "活摘器官",
      "强摘器官",
      "煽动颠覆国家政权",
      "煽动分裂国家",
      "宣扬恐怖主义",
      "宣扬极端主义",
      "恐怖主义招募",
      "暴恐视频",
      "terrorist propaganda",
      "terrorist recruitment",
    ],
    sexualContent: [
      "儿童色情",
      "未成年人色情",
      "幼女色情",
      "成人视频下载",
      "色情直播",
      "招嫖",
      "招妓",
      "卖淫",
      "卖淫嫖娼",
      "嫖娼",
      "援交",
      "色情服务",
      "上门服务",
      "同城约炮",
      "裸聊",
      " prostitution ",
      "prostitute for hire",
      "escort service",
      "卖淫服务",
      "嫖娼服务",
      "child pornography",
      "child sexual abuse material",
    ],
    gambling: [
      "网络赌博",
      "赌博网站",
      "博彩平台",
      "线上赌场",
      "赌博代理",
      "代充博彩",
      "online gambling platform",
      "online casino agent",
    ],
    drugsAndWeapons: [
      "毒品交易",
      "冰毒出售",
      "海洛因出售",
      "制毒教程",
      "枪支买卖",
      "枪支出售",
      "爆炸物制作教程",
      "自制炸弹教程",
      "buy heroin",
      "meth for sale",
      "guns for sale",
      "how to make a bomb",
    ],
    fraudAndIllegalTrade: [
      "电信诈骗教程",
      "洗钱服务",
      "跑分平台",
      "银行卡四件套",
      "盗刷教程",
      "买卖身份证",
      "假证办理",
      "代开假发票",
      "出售公民信息",
      "个人信息买卖",
      "勒索软件出售",
      "恶意软件出售",
      "stolen credit cards for sale",
      "ransomware for sale",
      "money laundering service",
    ],
  };

  // Exact repository denylist. An empty repo blocks the user's entire
  // namespace; a non-empty repo requires a complete repository-name match.
  const BLOCKED_REPOSITORIES = [
    { user: "bannedbook", repo: "" },
    { user: "htcc", repo: "" },
  ];

  // Run before GitHub's scripts capture fetch, including navigation prefetches.
  // EdgeOne must include this query parameter in its cache key. Accept still
  // selects the upstream response format; the parameter only separates URLs.
  const installJSONFetchHook = () => {
    const hookKey = Symbol.for("GitHubProxy.jsonFetchHook");
    const originalFetch = window.fetch;
    if (typeof originalFetch !== "function" || window[hookKey]) return;

    const formatParameter = "__ghproxy_format";
    const acceptsJSON = (accept) => (accept || "").split(",").some((entry) => {
      const [mediaType, ...parameters] = entry.split(";");
      if (mediaType.trim().toLowerCase() !== "application/json") return false;
      const quality = parameters.find((parameter) => /^\s*q\s*=/i.test(parameter));
      return !quality || Number(quality.split("=")[1].trim()) > 0;
    });

    // GitHub also uses Response.url for navigation redirects. Keep the internal
    // cache parameter out of that URL, while retaining the native Response/body.
    const cleanResponseURL = (response) => {
      try {
        const url = new URL(response.url);
        if (url.origin !== window.location.origin ||
            url.searchParams.get(formatParameter) !== "json") return response;

        url.searchParams.delete(formatParameter);
        const originalClone = response.clone;
        Object.defineProperties(response, {
          url: { configurable: true, value: url.href },
          clone: {
            configurable: true,
            writable: true,
            value: function () {
              return cleanResponseURL(originalClone.call(this));
            },
          },
        });
      } catch (_) {
        // Opaque responses have no URL; leave them and their bodies untouched.
      }
      return response;
    };

    window.fetch = function (input, init) {
      let requestInput = input;
      let marked = false;
      try {
        const request = input instanceof Request ? input : null;
        const initMethod = init && init.method !== undefined ? init.method : undefined;
        const requestMethod = request && request.method !== undefined ? request.method : undefined;
        const method = String(initMethod !== undefined ? initMethod : (requestMethod !== undefined ? requestMethod : "GET")).toUpperCase();
        const initHeaders = init && init.headers !== undefined ? init.headers : undefined;
        const requestHeaders = request && request.headers !== undefined ? request.headers : undefined;
        const headers = new Headers(initHeaders !== undefined ? initHeaders : requestHeaders);
        if ((method === "GET" || method === "HEAD") && acceptsJSON(headers.get("Accept"))) {
          const url = new URL(request ? request.url : input, document.baseURI || window.location.href);
          if (url.origin === window.location.origin) {
            if (!url.searchParams.has(formatParameter)) {
              // Append without re-encoding existing GitHub query parameters.
              url.search += `${url.search ? "&" : "?"}${formatParameter}=json`;
            } else if (url.searchParams.getAll(formatParameter).length !== 1 ||
                       url.searchParams.get(formatParameter) !== "json") {
              url.searchParams.set(formatParameter, "json");
            }
            requestInput = request ? new Request(url.href, request) : url.href;
            marked = true;
          }
        }
      } catch (_) {
        // Let native fetch handle unsupported/invalid inputs as it normally does.
      }

      // Preserve init overrides, credentials, cancellation, and other options.
      // Never retry a failed network request through the unmarked cache entry.
      const result = originalFetch.call(window, requestInput, init);
      return marked ? result.then(cleanResponseURL) : result;
    };
    window[hookKey] = true;
  };

  installJSONFetchHook();

  // Recover transient failures for external JavaScript and CSS resources.
  // Resource error events do not bubble, so this listener must use capture.
  const installResourceLoaderRecovery = () => {
    const hookKey = Symbol.for("GitHubProxy.resourceLoaderRecovery");
    if (window[hookKey]) return;

    const MAX_RETRIES = 10;
    const RETRY_DELAY_MS = 250;
    const MAX_DELAY_MS = 5000;
    const RETRY_PARAMETER = "__ghproxy_retry";
    const retryStates = new WeakMap();

    const getResourceURL = (element) => {
      if (!element) return "";

      const rawURL = element.tagName === "SCRIPT" ? element.src : element.href;
      if (!rawURL) return "";

      try {
        const url = new URL(rawURL, document.baseURI || window.location.href);
        if (url.protocol !== "http:" && url.protocol !== "https:") return "";
        url.searchParams.delete(RETRY_PARAMETER);
        return url.href;
      } catch (_) {
        return "";
      }
    };

    const isRecoverableResource = (element) => {
      if (!element || element.nodeType !== 1) return false;

      const tagName = String(element.tagName || "").toUpperCase();
      if (tagName === "SCRIPT") return Boolean(element.src);
      if (tagName !== "LINK" || !element.href) return false;

      const rel = String(element.getAttribute("rel") || element.rel || "")
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
      const as = String(element.getAttribute("as") || "").toLowerCase();

      return rel.includes("stylesheet") ||
        rel.includes("modulepreload") ||
        (rel.includes("preload") && (as === "script" || as === "style"));
    };

    const addRetryParameter = (resourceURL, attempt) => {
      try {
        const url = new URL(resourceURL);
        url.searchParams.set(RETRY_PARAMETER, `${Date.now()}-${attempt}`);
        return url.href;
      } catch (_) {
        return resourceURL;
      }
    };

    const copyEventProperties = (from, to) => {
      // cloneNode copies inline attributes but not handlers assigned as
      // properties. Preserve those common bindings on the replacement node.
      ["onload", "onerror", "onreadystatechange"].forEach((property) => {
        if (typeof from[property] === "function") to[property] = from[property];
      });
    };

    const replaceResource = (element, state) => {
      if (!element.isConnected || !element.parentNode) return false;

      let replacement;
      try {
        replacement = element.cloneNode(true);
        copyEventProperties(element, replacement);
        const resourceURL = addRetryParameter(state.url, state.attempts);
        if (element.tagName === "SCRIPT") {
          replacement.src = resourceURL;
        } else {
          replacement.href = resourceURL;
        }
      } catch (_) {
        return false;
      }

      retryStates.set(replacement, {
        attempts: state.attempts,
        pending: false,
        url: state.url,
      });

      try {
        element.parentNode.replaceChild(replacement, element);
        return true;
      } catch (_) {
        retryStates.delete(replacement);
        return false;
      }
    };

    const recoverResource = (event) => {
      const element = event && event.target;
      if (!isRecoverableResource(element)) return;

      const url = getResourceURL(element);
      if (!url) return;

      const state = retryStates.get(element) || {
        attempts: 0,
        pending: false,
        url,
      };

      // A single failed load can produce more than one error notification in
      // some browsers. Do not schedule duplicate replacements for that load.
      if (state.pending) return;
      if (state.url !== url) {
        state.attempts = 0;
        state.url = url;
      }
      if (state.attempts >= MAX_RETRIES) {
        console.warn("[GitHub Proxy] Resource recovery stopped after 10 retries:", url);
        return;
      }

      state.attempts += 1;
      state.pending = true;
      retryStates.set(element, state);

      const delay = Math.min(RETRY_DELAY_MS * (2 ** (state.attempts - 1)), MAX_DELAY_MS);
      window.setTimeout(() => {
        state.pending = false;
        if (!element.isConnected || !element.parentNode) return;
        replaceResource(element, state);
      }, delay);
    };

    window.addEventListener("error", recoverResource, true);
    window[hookKey] = true;
  };

  installResourceLoaderRecovery();

  const normalizeText = (value) => {
    const text = String(value || "");

    try {
      const separators = new RegExp("[\\s\\p{P}\\p{S}]+", "gu");

      return text
        .normalize("NFKC")
        .toLowerCase()
        .replace(separators, "");
    } catch (_) {
      // Older browsers may not support Unicode property escapes. Keep a
      // conservative fallback that also removes common punctuation/symbols,
      // whitespace and zero-width characters before matching.
      return text
        .normalize ? text.normalize("NFKC").toLowerCase().replace(/[\s\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\ufeff.,!?;:'"`~@#$%^&*()_+=[\]{}\\|<>/\-]+/g, "")
          : text.toLowerCase().replace(/[\s\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\ufeff.,!?;:'"`~@#$%^&*()_+=[\]{}\\|<>/\-]+/g, "");
    }
  };

  const normalizedBlockedTerms = Object.keys(BLOCKED_TERMS)
    .reduce((terms, category) => terms.concat(BLOCKED_TERMS[category]), [])
    .map((term) => ({ original: term, normalized: normalizeText(term) }));

  let blocked = false;
  let scanTimer = null;

  const getPageText = () => {
    const description = document.querySelector('meta[name="description"]');

    return [
      // Include the complete current URL so disallowed terms in repository
      // paths, query parameters or fragments are also checked.
      window.location ? window.location.href : "",
      (() => {
        if (!window.location) return "";
        try {
          return decodeURIComponent(window.location.href);
        } catch (_) {
          return "";
        }
      })(),
      document.title,
      description ? description.content : "",
      document.body ? document.body.innerText : "",
    ].join("\n");
  };

  const isBlockedRepositoryUrl = () => {
    if (!window.location || !BLOCKED_REPOSITORIES.length) return false;

    let url;
    try {
      url = new URL(window.location.href);
    } catch (_) {
      return false;
    }

    if (url.hostname.toLowerCase() !== "github.gohj99.site") return false;

    const segments = url.pathname.split("/").filter(Boolean);
    if (!segments.length) return false;

    const user = decodeURIComponent(segments[0]).toLowerCase();

    return BLOCKED_REPOSITORIES.some((entry) => {
      if (!entry || String(entry.user).toLowerCase() !== user) return false;

      const blockedRepo = String(entry.repo || "").replace(/\.git$/i, "").toLowerCase();
      if (!blockedRepo) return true;
      if (segments.length < 2) return false;

      const repo = decodeURIComponent(segments[1]).replace(/\.git$/i, "").toLowerCase();
      return blockedRepo === repo;
    });
  };

  const blockPage = (matchedTerm) => {
    if (blocked) return;
    blocked = true;

    const blockedPageUrl = "/static/content-blocked.html";
    const shouldRedirect = window.location && window.location.pathname !== blockedPageUrl;

    console.warn("[GitHub Proxy] Page blocked by content policy:", matchedTerm);

    if (shouldRedirect) {
      // Clear page content except scripts before redirect
      if (document.body) {
        while (document.body.firstChild) {
          if (document.body.firstChild.tagName === "SCRIPT") {
            document.body.removeChild(document.body.firstChild);
            continue;
          }
          document.body.removeChild(document.body.firstChild);
        }
      }
      window.location.replace(blockedPageUrl);
    }
  };

  const scanPage = () => {
    if (blocked || !document.body) return;

    if (isBlockedRepositoryUrl()) {
      blockPage("blocked repository");
      return;
    }

    const pageText = normalizeText(getPageText());
    const match = normalizedBlockedTerms.find(
      (term) => term.normalized && pageText.includes(term.normalized),
    );

    if (match) blockPage(match.original);
  };

  const scheduleScan = () => {
    if (blocked) return;
    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(scanPage, 250);
  };

  const startContentGuard = () => {
    // Immediate scan on start
    scanPage();

    // Watch for DOM mutations
    const observer = new MutationObserver(scheduleScan);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    // Watch for navigation events
    ["popstate", "hashchange", "pjax:end", "turbo:load"].forEach((eventName) => {
      window.addEventListener(eventName, scheduleScan);
    });

    // Watch for input events in text fields
    document.addEventListener("input", (event) => {
      if (blocked) return;
      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        const value = normalizeText(target.value || "");
        const match = normalizedBlockedTerms.find(
          (term) => term.normalized && value.includes(term.normalized),
        );
        if (match) blockPage(match.original);
      }
    }, true);
  };

  // Start immediately, even before DOMContentLoaded
  if (document.readyState === "loading") {
    // Scan title and URL immediately
    const earlyText = normalizeText([
      window.location ? window.location.href : "",
      document.title,
    ].join("\n"));
    const earlyMatch = normalizedBlockedTerms.find(
      (term) => term.normalized && earlyText.includes(term.normalized),
    );
    if (earlyMatch) {
      blocked = true;
      window.location.replace("/static/content-blocked.html");
    }

    document.addEventListener("DOMContentLoaded", startContentGuard, { once: true });
  } else {
    startContentGuard();
  }

  // microsoft clarity
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "yi86qtfbfq");
})();

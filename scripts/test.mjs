import assert from "node:assert/strict"
import { createServer } from "vite"

const server = await createServer({ server: { middlewareMode: true } })
try {
  const { WORDS, SOURCE_BOOKS, wordsInRoom } = await server.ssrLoadModule("/src/domain/words.ts")
  const { PREFIXES, PREFIX_VOCAB, matchesPrefixFilter, parsePrefixFilter, prefixLabel } = await server.ssrLoadModule("/src/domain/prefixVocab.ts")
  assert.deepEqual([...PREFIXES], ["trans", "pro", "pre", "in", "re", "st", "con", "sub", "under", "fac", "ide", "fund", "soc", "-ference"])
  assert.equal(PREFIX_VOCAB.length, 496)
  assert.equal(new Set(PREFIX_VOCAB.map((entry) => entry.word.toLowerCase())).size, 494)
  assert.deepEqual(
    Object.fromEntries(PREFIXES.map((prefix) => [prefix, PREFIX_VOCAB.filter((entry) => entry.prefix === prefix).length])),
    { trans: 12, pro: 36, pre: 24, in: 115, re: 129, st: 56, con: 68, sub: 18, under: 9, fac: 7, ide: 6, fund: 3, soc: 9, "-ference": 4 },
  )
  assert.equal(prefixLabel("soc"), "soc-")
  assert.equal(prefixLabel("-ference"), "-ference")
  assert.equal(new Set(PREFIX_VOCAB.map((entry) => entry.id)).size, PREFIX_VOCAB.length)
  for (const entry of PREFIX_VOCAB) {
    if (entry.number == null) assert.equal(entry.id, `${entry.prefix}-${entry.word.toLowerCase()}`)
    else assert.equal(entry.id, `${entry.prefix}-${entry.number}`)
    const word = entry.word.toLowerCase()
    if (entry.prefix.startsWith("-")) assert(word.endsWith(entry.prefix.slice(1)), entry.word)
    else assert(word.startsWith(entry.prefix), entry.word)
    assert(entry.meaning.length > 0)
    assert(!/[\u2E80-\u2FDF]/.test(entry.meaning), entry.meaning)
  }
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "transact").meaning, "vt. vi. 做业务,做交易")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "resident").meaning, "n. 居民,住戶;住院实习医生;adj. (在某地) 居住的")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "proclaim").meaning, "vt. 宣布,声明;表明,显示")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "concur").meaning, "vi. vt. (与某人) 意见一致,同意")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "consumption").meaning, "n. 消耗 (量);食用 (量);消费")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "statistic").meaning, "n. 统计数字 (或资料);统计学")
  const stWords = PREFIX_VOCAB.filter((entry) => entry.prefix === "st").map((entry) => entry.word)
  const sturdyIndex = stWords.indexOf("sturdy")
  assert.equal(stWords[sturdyIndex - 1], "stunt")
  assert.equal(stWords[sturdyIndex + 1], "stylish")
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => entry.word === "sturdy").map((entry) => [entry.prefix, entry.number, entry.meaning]),
    [["st", 3466, "adj. 牢固的,强壮的;坚定的"]],
  )
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "subconscious").meaning, "adj. 潜意识的 n. 潜意识")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "subject").meaning, "n. 主题;学科;对象;主语;臣民 adj. 易遭...的;取决于...的;受...支配 vt. 使臣服,使顺从;使遭受")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "subway").meaning, "n. 地铁;地下通道")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "undergo").meaning, "vt. 经历,经受,遭受")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "underneath").meaning, "prep. adv. 在...下面;在内心深处 n. 底层,底部")
  assert.equal(PREFIX_VOCAB.find((entry) => entry.word === "undertaking").meaning, "n. 任务,项目,事业;承诺")
  const facWords = [
    ["facilitate", 63, "vt. 促进,使便利"],
    ["facility", 2011, "n. 设备,设施;特色功能;天资"],
    ["factor", 2364, "n. 因素,要素;因子,因数;倍数;vt. 把...因素包括进去"],
    ["factual", 3073, "adj. 与事实有关的,真实的"],
    ["faculty", 3374, "n. 全体教员;院系;机能;能力"],
    ["facial", 3604, "adj. 面部的,脸上的;n. 面部护理"],
    ["faction", 3897, "n. 派别,派系;派系之争"],
  ]
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => entry.prefix === "fac").map((entry) => [entry.word, entry.number, entry.meaning]),
    facWords,
  )
  const ideWords = [
    ["idealize", 58, "vt. 将...视为理想,将...理想化"],
    ["identity", 85, "n. 身份,本体;特性,个性;相同"],
    ["ideology", 359, "n. 思想体系,意识形态"],
    ["identify", 406, "vt. 认出,确认,识别;发现,查明;显示身份"],
    ["identification", 737, "n. 确认,识别;身份证明;确定"],
    ["identical", 3776, "adj. 完全相同的,同样的"],
  ]
  const fundWords = [
    ["fund", 1852, "n. 基金,专款;资金;大量;vt. 资助,为...提供资金"],
    ["funding", 2039, "n. 资金,拨款"],
    ["fundamental", 2785, "adj. 根本的,最重要的;基础的;n. 根本,基础"],
  ]
  const socWords = [
    ["society", undefined, "n. 社会;社团"],
    ["social", undefined, "adj. 社会的;社交的"],
    ["societal", undefined, "adj. 社会层面的(书面、作文好用)"],
    ["socialize", undefined, "v. 社交;交往"],
    ["sociable", 1686, "adj. 善于交际的"],
    ["sociology", 590, "n. 社会学"],
    ["sociologist", undefined, "n. 社会学家"],
    ["socialism", undefined, "n. 社会主义"],
    ["socialist", undefined, "n./adj. 社会主义者;社会主义的"],
  ]
  assert.equal(parsePrefixFilter("soc"), "soc")
  assert.equal(parsePrefixFilter("ide"), "ide")
  assert.equal(parsePrefixFilter("fund"), "fund")
  assert.equal(parsePrefixFilter("-ference"), "-ference")
  assert.equal(parsePrefixFilter("ference"), "all")
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => matchesPrefixFilter(entry, "soc")).map((entry) => [entry.word, entry.number, entry.meaning]),
    socWords,
  )
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => entry.number == null).map((entry) => entry.word),
    ["continuous", "society", "social", "societal", "socialize", "sociologist", "socialism", "socialist", "inference", "conference"],
  )
  const continuous = PREFIX_VOCAB.find((entry) => entry.word === "continuous")
  assert.equal(continuous.prefix, "con")
  assert.equal(continuous.meaning, "adj. 持续的，连续的；进行式的")
  assert.equal(continuous.number, undefined)
  assert.equal(matchesPrefixFilter(continuous, "con+4"), false)
  for (const word of ["socioeconomic", "sociocultural", "sociopolitical", "sociolinguistic", "sociolinguistics", "socialization", "socialisation", "sociobiology", "conceal", "conquer", "consent", "stray", "ideomotor", "facade", "facet", "deference", "circumference"]) {
    assert.equal(PREFIX_VOCAB.some((entry) => entry.word.toLowerCase() === word), false, word)
  }
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => entry.word === "indifference").map((entry) => [entry.prefix, entry.number, entry.meaning]),
    [["in", 3599, "n. 不感兴趣,不关心,冷淡"]],
  )
  const ferenceWords = [
    ["inference", undefined, "n. 推论，推断的结果；推理，推断"],
    ["reference", 2676, "n. 提到;参考 (书目);推荐信;vt. 查阅,参考"],
    ["conference", undefined, "n. 会议"],
    ["preference", 3172, "n. 偏好;优惠,优待"],
  ]
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => matchesPrefixFilter(entry, "-ference")).map((entry) => [entry.word, entry.number, entry.meaning]),
    ferenceWords,
  )
  assert.equal(PREFIX_VOCAB.filter((entry) => entry.prefix === "-ference" && (entry.number === 1370 || entry.number === 3008)).length, 0)
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => entry.word === "reference").map((entry) => [entry.prefix, entry.number, entry.meaning]),
    [
      ["re", 2676, "n. 提到;参考 (书目);推荐信;vt. 查阅,参考"],
      ["-ference", 2676, "n. 提到;参考 (书目);推荐信;vt. 查阅,参考"],
    ],
  )
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => entry.word === "preference").map((entry) => [entry.prefix, entry.number, entry.meaning]),
    [
      ["pre", 3172, "n. 偏好;优惠,优待"],
      ["-ference", 3172, "n. 偏好;优惠,优待"],
    ],
  )
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => matchesPrefixFilter(entry, "ide")).map((entry) => [entry.word, entry.number, entry.meaning]),
    ideWords,
  )
  assert.deepEqual(
    PREFIX_VOCAB.filter((entry) => matchesPrefixFilter(entry, "fund")).map((entry) => [entry.word, entry.number, entry.meaning]),
    fundWords,
  )
  const conPlus4Words = [
    ["concave", 578], ["concept", 643], ["concern", 3537], ["concert", 413],
    ["conduct", 3373], ["confine", 3896], ["confirm", 1187], ["conform", 9],
    ["consist", 1287], ["console", 212], ["consult", 4004], ["consume", 1060],
    ["contain", 1438], ["contest", 2005], ["context", 3831], ["convert", 3877],
  ]
  assert.equal(parsePrefixFilter("con+4"), "con+4")
  assert.equal(parsePrefixFilter("con 4"), "con+4")
  assert.equal(parsePrefixFilter("con"), "con")
  const conPlus4 = PREFIX_VOCAB.filter((entry) => matchesPrefixFilter(entry, "con+4"))
  assert.equal(conPlus4.length, 16)
  assert.deepEqual(conPlus4.map((entry) => [entry.word, entry.number]), conPlus4Words)
  assert.equal(PREFIX_VOCAB.filter((entry) => entry.prefix === "con" && matchesPrefixFilter(entry, "con+4")).length, 16)
  assert.equal(PREFIX_VOCAB.filter((entry) => matchesPrefixFilter(entry, "con")).length, 68)
  assert.equal(PREFIX_VOCAB.length + conPlus4.length, 512)
  const { randomCandidate } = await server.ssrLoadModule("/src/domain/schedule.ts")
  const { mergeStores, parseStoreJson, serializeStore, selfCheckMerge } = await server.ssrLoadModule("/src/domain/mergeProgress.ts")
  const { totalsFor } = await server.ssrLoadModule("/src/domain/progressCounts.ts")
  selfCheckMerge()
  assert.equal(new Set(WORDS.map((word) => word.id)).size, WORDS.length)
  for (const book of SOURCE_BOOKS) {
    const refs = WORDS.flatMap((word) => word.sources ?? []).filter((source) => source.bookId === book.id)
    assert.equal(refs.length, book.entries)
    assert.deepEqual(refs.map((ref) => ref.index).sort((a, b) => a - b), Array.from({ length: book.entries }, (_, i) => i + 1))
    assert(wordsInRoom(`book-${book.id}`).every((word) => word.sources.some((ref) => ref.bookId === book.id)))
  }
  const pool = WORDS.slice(0, 3)
  const empty = () => ({ version: 1, cards: {}, events: [] })
  const card = (counts = {}, updated = 1) => ({ ease: 2.5, interval: 1, repetitions: 1, due: 1, lapses: 0, counts, updated })
  let data = empty(), last
  for (let round = 0; round < 3; round++) {
    const seen = new Set()
    for (let i = 0; i < pool.length; i++) {
      const word = randomCandidate(pool, data, last, () => 0.5)
      assert(!seen.has(word.id), "no repeat within a round")
      if (!i && last) assert.notEqual(word.id, last, "no immediate repeat across rounds")
      seen.add(word.id); last = word.id
      data.cards[word.id] = card({ a: { reviews: round + 1, errors: 0, fuzzy: 0 } })
      data = parseStoreJson(serializeStore(data)) // simulate reload after every review
    }
    assert.equal(seen.size, pool.length)
  }
  assert.equal(randomCandidate([], data), undefined)
  assert.equal(randomCandidate(pool.slice(0, 1), data).id, pool[0].id)
  const left = { ...empty(), cards: { x: card({ a: { reviews: 4, errors: 2, fuzzy: 1 } }, 1) } }
  const right = { ...empty(), cards: { x: card({ b: { reviews: 3, errors: 3, fuzzy: 0 } }, 2) } }
  const merged = mergeStores(left, right)
  assert.deepEqual(totalsFor(merged.cards.x), { reviews: 7, errors: 5, fuzzy: 1 })
  assert.equal(serializeStore(mergeStores(merged, right)), serializeStore(merged), "repeated sync must not double-count")
  assert.equal(serializeStore(mergeStores(left, right)), serializeStore(mergeStores(right, left)))
  const legacy = { ...empty(), cards: { x: { ease: 2.5, interval: 1, repetitions: 1, due: 1, lapses: 8 } } }
  const migrated = parseStoreJson(serializeStore(legacy))
  assert.equal(totalsFor(migrated.cards.x).errors, 8)
  assert.equal(totalsFor(mergeStores(migrated, legacy).cards.x).errors, 8)
  assert.throws(() => parseStoreJson(JSON.stringify({ ...empty(), cards: { x: card({ a: { reviews: 1, errors: -1, fuzzy: 0 } }) } })))

  // Real sync orchestration against a mock Gist. No credentials or user data.
  const cache = new Map()
  const storage = { getItem: (key) => cache.get(key) ?? null, setItem: (key, value) => cache.set(key, value), removeItem: (key) => cache.delete(key) }
  globalThis.localStorage = storage
  globalThis.sessionStorage = storage
  const timers = new Map(); let timer = 0
  globalThis.window = Object.assign(new EventTarget(), {
    setTimeout: (callback) => { timers.set(++timer, callback); return timer },
    clearTimeout: (id) => timers.delete(id), setInterval: () => 1,
  })
  globalThis.document = Object.assign(new EventTarget(), { visibilityState: "visible" })
  Object.defineProperty(globalThis, "navigator", { value: { onLine: true }, configurable: true })
  const originalFetch = globalThis.fetch
  let offline = false
  const gist = { id: "abcdef0123456789", public: false, html_url: "https://gist.github.com/abcdef0123456789", files: {} }
  const patches = []
  globalThis.fetch = async (input, init = {}) => {
    if (offline) throw new TypeError("offline")
    const url = String(input)
    if (init.method === "POST") {
      const body = JSON.parse(init.body); assert.equal(body.public, false)
      gist.files = body.files
      return Response.json(gist)
    }
    if (init.method === "PATCH") {
      const files = JSON.parse(init.body).files
      assert(Object.keys(files).every((name) => name.startsWith("atrium-device-")))
      patches.push(files); gist.files = { ...gist.files, ...files }
      return Response.json(gist)
    }
    return Response.json(url.includes("/gists?") ? [] : gist)
  }
  const store = await server.ssrLoadModule("/src/domain/store.ts")
  const sync = await server.ssrLoadModule("/src/domain/githubSync.ts")
  sync.installGithubSync()
  assert.equal(await sync.connectGithub("test-token", ""), true)
  store.reviewWord(pool[0].id, "forgot", 100)
  await sync.syncGithubNow()
  assert.equal(totalsFor(store.getSnapshot().cards[pool[0].id]).errors, 1)
  const remote = empty()
  remote.cards[pool[0].id] = card({ otherDevice: { reviews: 2, errors: 2, fuzzy: 0 } }, 200)
  gist.files["atrium-device-other.json"] = { content: serializeStore(remote) }
  await sync.syncGithubNow()
  assert.equal(totalsFor(store.getSnapshot().cards[pool[0].id]).errors, 3)
  await sync.syncGithubNow()
  assert.equal(totalsFor(store.getSnapshot().cards[pool[0].id]).errors, 3)
  offline = true
  store.reviewWord(pool[0].id, "forgot", 300)
  await sync.syncGithubNow()
  assert(sync.getGithubSyncSnapshot().lastError)
  assert.equal(totalsFor(store.getSnapshot().cards[pool[0].id]).errors, 4)
  offline = false
  await sync.syncGithubNow()
  assert.equal(sync.getGithubSyncSnapshot().lastError, null)
  assert(patches.length > 0)
  assert(!JSON.stringify(gist.files).includes("test-token"))
  globalThis.fetch = originalFetch
  console.log(`PASS: ${WORDS.length} words; all 11,767 PDF references; ${PREFIX_VOCAB.length} prefix entries; random rounds/reload; legacy migration; concurrent-device counters; offline/reconnect sync.`)
} finally {
  await server.close()
}

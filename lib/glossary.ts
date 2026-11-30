export type Term = { id: string; en: { term: string; def: string }; ja: { term: string; def: string } };

/** Every term defined once. Posts link to these with <Term id="...">. */
export const GLOSSARY: Term[] = [
  {
    id: "bpb",
    en: { term: "Bits per byte", def: "How surprised the model is by held-out text, averaged per byte of that text. Lower is better. Counting per byte instead of per token lets models with different tokenizers be compared fairly." },
    ja: { term: "バイトあたりビット数（bpb）", def: "評価用テキストに対するモデルの「驚き」を、テキスト 1 バイトあたりで平均したもの。低いほど良い。トークンではなくバイトで数えるので、トークナイザーの違うモデルも公平に比べられます。" },
  },
  {
    id: "bpt",
    en: { term: "Bits per token", def: "The same measure counted per token. Used when every model in a comparison shares one tokenizer." },
    ja: { term: "トークンあたりビット数", def: "同じ指標をトークン単位で数えたもの。比べるモデルが同じトークナイザーを使うときに使います。" },
  },
  {
    id: "equal-compute",
    en: { term: "Equal compute", def: "Both models get the same training time on the same GPU, and each takes as many steps as it can. A faster model gets more steps. This is the fairest test of an architecture." },
    ja: { term: "計算量をそろえた比較", def: "両方のモデルに同じ GPU で同じ学習時間を与え、それぞれできるだけ多くのステップを進めます。速いモデルほど多くのステップを踏めます。アーキテクチャのもっとも公平な比べ方です。" },
  },
  {
    id: "equal-steps",
    en: { term: "Equal steps", def: "Both models train for the same number of steps on the same data, however long each step takes. It compares what each architecture learns per example, not its speed." },
    ja: { term: "ステップ数をそろえた比較", def: "1 ステップにかかる時間に関係なく、同じデータで同じステップ数だけ学習させます。速度ではなく、1 例あたりに何を学べるかを比べます。" },
  },
  {
    id: "tonn",
    en: { term: "TONN", def: "Exea Labs' architecture (pronounced \"tone\"). A TONN layer is a set of small circuits whose types are chosen during training by a search, so the network builds part of its own architecture from data." },
    ja: { term: "TONN（トーン）", def: "Exea Labs のアーキテクチャ。TONN 層は小さな回路の集まりで、回路の種類は学習中の探索で決まります。ネットワークがデータから自分のアーキテクチャの一部を組み立てます。" },
  },
  {
    id: "circuit",
    en: { term: "Circuit (slot)", def: "One small computation inside a TONN layer, such as a short convolution or a running sum. A layer has a fixed number of slots, and each slot holds one circuit type." },
    ja: { term: "回路（スロット）", def: "TONN 層の中の小さな計算ひとつ。短い畳み込みや累積和など。層には決まった数のスロットがあり、各スロットに回路の種類がひとつ入ります。" },
  },
  {
    id: "streams",
    en: { term: "Streams A, B and C", def: "The three inputs every circuit reads, each a slice of the layer's input projection. A circuit may use one, two or all three." },
    ja: { term: "ストリーム A・B・C", def: "すべての回路が読む 3 つの入力。層の入力射影の一部です。回路は 1 つ、2 つ、または 3 つすべてを使います。" },
  },
  {
    id: "hybrid",
    en: { term: "Hybrid (2:1)", def: "ExeaLM's default layout: every third layer is a TONN layer and the other two are full attention layers. At 0.1B that is TONN at layers 0, 3, 6, 9 and 12." },
    ja: { term: "ハイブリッド（2:1）", def: "ExeaLM の標準構成。3 層に 1 層が TONN 層で、残り 2 層はフルアテンション層。0.1B では第 0・3・6・9・12 層が TONN です。" },
  },
  {
    id: "llama",
    en: { term: "Llama-style transformer", def: "Our baseline: a standard modern transformer (attention with rotary positions, gated MLP, RMS normalization) with the same width, depth and tokenizer as the model it is compared with." },
    ja: { term: "Llama 型トランスフォーマー", def: "比較の基準。回転位置埋め込みつきアテンション、ゲートつき MLP、RMS 正規化を使う標準的なトランスフォーマーで、比べる相手と同じ幅・深さ・トークナイザーにそろえます。" },
  },
  {
    id: "conv-start",
    en: { term: "Convolution-heavy start", def: "The starting draw of circuits favours short convolutions (4 times the usual chance) and disfavours delays and gated units (a quarter). It fixed the hybrid's bad seed." },
    ja: { term: "畳み込み寄りの初期配置", def: "最初の回路の抽選で、短い畳み込みを通常の 4 倍、遅延とゲートユニットを 4 分の 1 の確率にします。ハイブリッドの悪いシードを直した設定です。" },
  },
  {
    id: "search",
    en: { term: "Architecture search", def: "During training, TONN measures how much each group of circuits is worth (how much the loss rises when that group is switched off) and redraws the weakest slots." },
    ja: { term: "アーキテクチャ探索", def: "学習中に、TONN は回路のグループごとの価値（そのグループを止めたときに損失がどれだけ上がるか）を測り、もっとも弱いスロットを引き直します。" },
  },
  {
    id: "swarm",
    en: { term: "Swarm", def: "Several copies of the model (agents) that run side by side and share one message board. In training, a batch holds many swarms." },
    ja: { term: "スウォーム", def: "並んで動き、ひとつの掲示板を共有するモデルの複数のコピー（エージェント）。学習では 1 つのバッチに多くのスウォームが入ります。" },
  },
  {
    id: "board",
    en: { term: "Agent board (AG)", def: "The circuit agents use to talk. After each chunk an agent posts a message (a value, a key and a strength). In later chunks it reads the earlier posts on the board, its teammates' and its own, with attention." },
    ja: { term: "エージェント掲示板（AG）", def: "エージェント同士が話すための回路。各チャンクのあとにメッセージ（値・キー・強さ）を投稿します。後のチャンクで、掲示板にある前の投稿（仲間の投稿と自分の投稿）をアテンションで読みます。" },
  },
  {
    id: "relay",
    en: { term: "Relay task", def: "A test of the board. Agent A reads facts of the form key, value. Agent B is asked for the values and never sees the facts, so it can answer only through the board. Keys and values are random tokens, so chance is 1 in 64." },
    ja: { term: "中継タスク", def: "掲示板のテストです。エージェント A が「キー、値」の形の事実を読みます。エージェント B は値を聞かれますが、事実を見ることはありません。答えるには掲示板を使うしかありません。キーと値はランダムなトークンなので、偶然の正答率は 64 分の 1 です。" },
  },
  {
    id: "lookup",
    en: { term: "Lookup task", def: "A test of retrieval. A fresh library of facts, never seen in training, is attached. The model reads a list of keys and must give each value, which exists only in the library. Chance is 1 in 64." },
    ja: { term: "検索タスク", def: "検索のテストです。学習で一度も見ていない事実のライブラリを新しく付けます。モデルはキーの一覧を読み、それぞれの値を答えます。値はライブラリの中にしかありません。偶然の正答率は 64 分の 1 です。" },
  },
  {
    id: "retrieval",
    en: { term: "Retrieval (RG)", def: "The circuit that searches a read-only library of text chunks, using embeddings the model learns itself, and reads the chunks it finds." },
    ja: { term: "検索（RG）", def: "モデル自身が学んだ埋め込みで、テキストチャンクの読み取り専用ライブラリを検索し、見つけたチャンクを読む回路です。" },
  },
  {
    id: "chunk",
    en: { term: "Chunk", def: "A fixed run of tokens (64 in the real model). Retrieval searches and the board posts once per chunk." },
    ja: { term: "チャンク", def: "決まった長さのトークン列（実機では 64）。検索と掲示板への投稿はチャンクごとに 1 回行います。" },
  },
  {
    id: "oracle",
    en: { term: "Oracle search", def: "A diagnostic: the search is forced to look inside the right article. If retrieval helps with the oracle but not with the learned search, the search is the problem." },
    ja: { term: "オラクル検索", def: "診断用の設定。検索が必ず正しい記事の中を見るようにします。オラクルでは効くのに学習した検索では効かないなら、問題は検索です。" },
  },
  {
    id: "hit-rate",
    en: { term: "Hit rate", def: "How often the search returns a chunk of the right article among its top 4 results." },
    ja: { term: "ヒット率", def: "検索の上位 4 件に正しい記事のチャンクが入る割合です。" },
  },
  {
    id: "lexical",
    en: { term: "Rare-word keys", def: "A second part of each retrieval key: a fixed random code for every token in the chunk, weighted by how rare the token is. Chunks that share names and terms match from the first step." },
    ja: { term: "希少語キー", def: "検索キーの第 2 の部分。チャンク内の各トークンに固定のランダムな符号を割り当て、そのトークンの珍しさで重みづけします。名前や用語を共有するチャンクが最初のステップから一致します。" },
  },
  {
    id: "seed",
    en: { term: "Seed", def: "The number that fixes a run's random choices: starting weights, starting circuits and data order. A result that holds on two seeds is less likely to be luck." },
    ja: { term: "シード", def: "実行の乱数（初期重み、初期回路、データの順序）を決める数。2 つのシードで成り立つ結果は、偶然である可能性が低くなります。" },
  },
  {
    id: "tokenizer",
    en: { term: "Tokenizer", def: "Splits text into tokens, the units the model reads. ExeaLM uses byte-level BPE with 32,768 tokens, trained on English, Japanese and code." },
    ja: { term: "トークナイザー", def: "テキストをモデルが読む単位（トークン）に分けるもの。ExeaLM は英語・日本語・コードで学習した 32,768 語彙のバイトレベル BPE を使います。" },
  },
  {
    id: "prefix-scan",
    en: { term: "Prefix scan", def: "A way to compute a running sum over a sequence in parallel, in a logarithmic number of passes instead of one step at a time." },
    ja: { term: "プレフィックススキャン", def: "系列の累積和を 1 ステップずつではなく、対数回のパスで並列に計算する方法です。" },
  },
  {
    id: "params",
    en: { term: "Parameters", def: "The number of learned weights. ExeaLM's planned size is 0.1 billion: 104.8M with a 49k vocabulary and about 94M with the 32k tokenizer. Before gated attention became the default (2026-11-13) it was 101.1M and about 90M." },
    ja: { term: "パラメータ数", def: "学習される重みの数。ExeaLM の予定サイズは 0.1B で、49k 語彙で 1 億 480 万、32k トークナイザーで約 9,400 万です。ゲート付きアテンションを標準にする前（2026-11-13 まで）は 1 億 110 万と約 9 千万でした。" },
  },
  {
    id: "gated-attention",
    en: { term: "Gated attention", def: "Attention whose output is multiplied, channel by channel, by a gate between 0 and 1 computed from the layer's input. A head can turn its output down when it has nothing useful to add. From Qiu et al. (2025); Qwen3-Next and Qwen3.5 use it." },
    ja: { term: "ゲート付きアテンション", def: "アテンションの出力に、層の入力から計算した 0〜1 のゲートをチャネルごとに掛けたもの。役に立つ情報がないとき、ヘッドは出力を小さくできます。Qiu ら（2025）の提案で、Qwen3-Next と Qwen3.5 が使っています。" },
  },
  {
    id: "qk-norm",
    en: { term: "QK-norm", def: "Normalising each attention head's queries and keys (RMSNorm) before they are compared, so attention scores cannot grow without bound during training. Qwen3 uses it." },
    ja: { term: "QK-norm", def: "比べる前に、各アテンションヘッドのクエリとキーを正規化（RMSNorm）すること。学習中にアテンションのスコアが際限なく大きくなるのを防ぎます。Qwen3 が使っています。" },
  },
  {
    id: "deltanet",
    en: { term: "Gated DeltaNet", def: "A linear-attention layer with a fixed-size memory. At each token it overwrites what it stored for the current key (the delta rule) and lets older memory fade (the gate). Its cost grows linearly with length. Qwen3.5 uses it in three of every four layers." },
    ja: { term: "Gated DeltaNet", def: "固定サイズのメモリを持つ線形アテンション層。トークンごとに、いまのキーに対して覚えていた内容を書き換え（デルタ則）、古い記憶を薄めます（ゲート）。計算量は長さに比例します。Qwen3.5 は 4 層のうち 3 層で使っています。" },
  },
  {
    id: "re-mention",
    en: { term: "Re-mention", def: "A rare word from the first half of an article that comes up again in the second half, before the text being read has used it. The model can only predict it well if it remembers the first half, so the real-text memory test scores these words." },
    ja: { term: "再登場語", def: "記事の前半に出てきた珍しい単語で、読んでいる後半のテキストにまだ出ていないうちに再び出てくるもの。前半を覚えていなければうまく予測できないので、実テキストでのメモリのテストはこの単語で採点します。" },
  },
  {
    id: "notes",
    en: { term: "Notes", def: "A knowledge base made of board posts. A reader agent reads each document once, ahead of time, and its posts are stored. Later the model reads the stored posts through its board circuits, without ever training on the documents." },
    ja: { term: "ノート", def: "掲示板の投稿でできた知識ベース。読み手のエージェントが各文書を前もって一度読み、その投稿を保存します。モデルは後で、文書で学習することなく、掲示板の回路を通して保存された投稿を読みます。" },
  },
  {
    id: "bm25",
    en: { term: "BM25", def: "A classic keyword search. It ranks documents by the rare words they share with the query. Ordinary RAG systems often use it to choose the passages they paste into the prompt." },
    ja: { term: "BM25", def: "昔からあるキーワード検索。クエリと共有する珍しい単語で文書を順位づけします。ふつうの検索拡張（RAG）では、プロンプトに貼る文章を選ぶのによく使われます。" },
  },
  {
    id: "e5",
    en: { term: "E5", def: "A released embedding model (E5-large-v2) that turns a question and each paragraph into a vector. The paragraphs whose vectors point closest to the question's are ranked first. It searches by meaning, where BM25 searches by shared words." },
    ja: { term: "E5", def: "公開されている埋め込みモデル（E5-large-v2）。質問と各段落をベクトルに変え、質問のベクトルに最も近い段落を上位に並べます。BM25 が共有する単語で探すのに対し、E5 は意味で探します。" },
  },
  {
    id: "gpu-hour",
    en: { term: "GPU-hour", def: "One GPU used for one hour. Shared computers count usage this way: a job on 4 GPUs for 12 hours costs 48 GPU-hours." },
    ja: { term: "GPU 時間", def: "GPU 1 枚を 1 時間使った量。共用の計算機では使用量をこの単位で数えます。4 枚の GPU で 12 時間のジョブは 48 GPU 時間です。" },
  },
  {
    id: "checkpoint",
    en: { term: "Checkpoint", def: "A file with everything a training run needs to continue later: the weights, the optimizer's state, the current circuits and the state of every random number generator." },
    ja: { term: "チェックポイント", def: "学習を後で続けるために必要なものをすべて入れたファイル。重み、オプティマイザの状態、その時点の回路、すべての乱数生成器の状態を含みます。" },
  },
  {
    id: "bf16",
    en: { term: "bf16", def: "A 16-bit number format (bfloat16) with the range of 32-bit numbers and fewer digits. GPUs multiply it much faster. ExeaLM uses it for most of the model and keeps its running sums and memory circuits in 32-bit." },
    ja: { term: "bf16", def: "16 ビットの数値形式（bfloat16）。32 ビットと同じ範囲を、少ない桁数で表します。GPU ではずっと速く掛け算できます。ExeaLM はモデルの大部分で使い、累積和とメモリ回路は 32 ビットのままにしています。" },
  },
  {
    id: "value-residual",
    en: { term: "Value residual", def: "A change to attention from the ResFormer paper: every attention layer after the first mixes the first attention layer's values into its own, with two learned weights." },
    ja: { term: "バリュー残差", def: "ResFormer 論文によるアテンションの変更。2 層目以降の各アテンション層が、最初のアテンション層のバリューを、学習される 2 つの重みで自分のバリューに混ぜます。" },
  },
  {
    id: "xsa",
    en: { term: "Exclusive self-attention (XSA)", def: "A change to attention: each head's output loses the part that points along the token's own value, so attention adds only what comes from other tokens." },
    ja: { term: "排他的セルフアテンション（XSA）", def: "アテンションの変更。各ヘッドの出力から、そのトークン自身のバリューの方向の成分を取り除きます。アテンションは他のトークンから来る情報だけを足します。" },
  },
  {
    id: "read-stream",
    en: { term: "Reading as a stream", def: "Reading a long document 512 tokens at a time while carrying the model's state from one window to the next: the TONN layers' state and the attention layers' keys and values of the window before." },
    ja: { term: "ストリームとして読む", def: "長い文書を 512 トークンずつ読み、窓から次の窓へモデルの状態を引き継ぐ読み方。引き継ぐのは TONN 層の状態と、直前の窓のアテンションのキーとバリューです。" },
  },
  {
    id: "exact-match",
    en: { term: "Exact match", def: "A target counts only if the model's top guess is right at every one of its tokens, given the true text before it. It is what greedy decoding would write for that span." },
    ja: { term: "完全一致", def: "対象の各トークンで、モデルの第一候補がすべて正しいときだけ正解とする採点。直前までは正しい文章を与えます。貪欲デコードでその部分を書いたときと同じ結果になります。" },
  },
  {
    id: "pass-key",
    en: { term: "Pass key", def: "A five-digit number planted in a long text (\"The pass key is 48213. Remember it.\"), which the model must give back at the end. It tests exact retrieval from far back." },
    ja: { term: "パスキー", def: "長い文章の途中に埋め込んだ 5 桁の数字（「パスキーは 48213 です。覚えてください。」）。最後にモデルが答えられるかで、離れた位置からの正確な取り出しを測ります。" },
  },
  {
    id: "open-book",
    en: { term: "Open book", def: "A benchmark question with passages from the library placed before it, found by a search on the question. Closed book is the question alone." },
    ja: { term: "オープンブック", def: "質問の前に、質問で検索したライブラリの文章を置いて解く設定。質問だけで解くのはクローズドブックです。" },
  },
];

export const glossaryById = Object.fromEntries(GLOSSARY.map((g) => [g.id, g]));

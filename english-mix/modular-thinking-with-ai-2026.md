---
id: modular-thinking-with-ai-2026
title: "「ここだけ直して」と頼んだのに — Why did AI rebuild everything?"
subtitle: "From dominoes to a 1972 paper on software design"
created: "2026-12-15"
updated: "2026-12-15"
type: "Conceptual Paper"
status: "公開"
abstract: "Why does a small revision turn into a full redesign? AIとの対話で生まれた疑問を、software design and a hypothetical business planを通じて考える。"
---

# 「ここだけ直して」と頼んだのに — Why did AI rebuild everything?

## 1｜修正を頼んだら、新築になった

AIと資料を作っていると、部分を変えたときに全部を一から考え直してしまう節がある。

Imagine researching competitors, identifying customer frustrations, and forming a hypothesis about differentiation. Then you notice a problem with your customer categories. You ask AI to change just that part.

すると、新しい資料構成が出てくる。Looks great. But where did all the previous research go?

It's like asking someone to fix a leaking pipe and coming home to a completely new house. Some of the furniture is missing, too.

これは特定の案件の記録ではなく、これまで感じた問題を具体化した例だ。At first, the solution seems simple: tell AI not to delete anything. But that instruction doesn't tell it what should change and what should remain.

**What does it actually mean to change just one part?**

## 2｜レゴだと思ったら、ドミノだった

最初に浮かんだのはレゴだった。You don't need to take an entire LEGO model apart just to replace one piece.

But a business plan works differently. Change the number of customers, and projected revenue changes. Change the revenue, and projected profit changes.

むしろドミノに近い。If AI and I knock down the entire arrangement every time we need to fix something, we will never finish.

ただし、絶対に倒さないようにするのもおかしい。If the number of customers falls by half and the profit forecast remains unchanged, we are preserving a mistake, not preserving our work.

必要なのは、倒してよい範囲と立てたままにすべき範囲の区別ではないか。

## 3｜1972年、すでに似た問題を考えた人がいた

計算機科学者デイヴィッド・パーナス（David Parnas）の1972年の論文が手がかりになる。[Original paper](https://doi.org/10.1145/361598.361623)

He examined a small program that creates an index by rotating the words in each line and sorting the resulting lines. 例えば「赤い靴を買う」を「靴を買う 赤い」「買う 赤い 靴を」のように循環させる処理を想像するとよい。これは説明用の日本語の例である。

The obvious approach is to divide the work into input, sorting, and output. つまり処理の順番に沿って分担する。

Parnas compared this with another approach: group design decisions that might change, such as the way text is stored, and expose only the operations other parts need. これが情報隠蔽（information hiding）である。

In his example, changing the storage format affects the entire system under the first design but can be confined to the storage module under the second. [Full-text reproduction](https://www.12000.org/my_notes/old_unix_notes/ACM_classics/may_96_criteria_to_be_used_in_decomposing_programms/index.html)

単に仕事を細かく分けるだけでは足りない。How we draw the boundaries determines how much work needs to be redone later.

この論文はソフトウェアの研究であり、AIを使った論点整理の効果を実証したものではない。それでも、説明順に沿った分担と、検討を再利用するための分担は違うのではないか、という問いが生まれる。

## 4｜架空の月額サービスで、何が倒れるか確かめる

Let's try a hypothetical business plan for a subscription service, with three issues:

- A：What do competitors offer?
- B：How many customers will buy our service?
- C：Will the business be profitable?

競合の月額料金は1,000円、自社は1,200円。一人当たりの月間変動費は200円、月間固定費は18万円とする。All these numbers are hypothetical.

Now revise expected customers from 200 to 150. Monthly profit = customers × (price − variable cost per customer) − fixed costs.

| Item | Before | After |
| --- | ---: | ---: |
| A：Competitor's monthly price | 1,000円 | 1,000円 |
| B：Expected customers | 200 | 150 |
| C：Monthly revenue | 24万円 | 18万円 |
| C：Monthly profit | 2万円 | −3万円 |

顧客数を変更すると、黒字・赤字の判定まで変わった。We cannot revise B and leave C untouched. But under these assumptions, the competitor's price is unchanged, so there is no reason to repeat that part of A.

逆に、顧客分類を二つから三つに変えても、全体の顧客数や推計の確度、その他の計算条件が変わらなければ、Cの結果は変わらない。An internal change is not necessarily a change to the information another issue depends on.

ここで確かめたのは仮定の下での計算と依存関係であり、AIの作業時間や修正精度を測った実験ではない。Nor does an expected loss automatically rule out market entry. Investment periods and alternatives also matter.

The right question is not whether to change one thing or everything. It is which other issues depend on the change.

## 5｜資料の順番ではなく、論点を仕事の単位にする

ここで役立つのが論点ツリー（issue tree）だ。Start with a central question and break it into smaller questions that help answer it.

問いを並べ替え、分解し、必要性を吟味する。この作業を「論点を転がす」と呼びたい。Humans should decide which questions matter, whether the connections make sense, and whether the audience will recognize the need to answer them. AI can generate alternatives, raise objections, and point out gaps.

Logical structure is not presentation order. 採算から説明しても競合から説明してもよい。しかし顧客数が利益計算の前提であることは変わらない。

Each answer needs a claim, evidence, and a warrant. 主張・根拠・論拠を対応させる。A survey showing customer dissatisfaction may be evidence of a problem, but it does not establish demand by itself. Willingness to pay and available alternatives matter when connecting the evidence to the claim.

論証を物語の順番に合わせて作るのではなく、成立した論証をどう伝えるかを後から考える。Dependencies that cross branches of the issue tree should also be recorded.

## 6｜ドミノを倒さずに、一緒に並べる仕組み

A module is a unit designed so that it can be handled somewhat independently, with clear connections to other units. 論点をそのような単位にするのが、思考のモジュール化である。

各論点に、次の六つを記録する運用を試してみたい。

- ID and question：何を明らかにするか。
- Input conditions：前提、依存する論点。
- Investigation：仮説、主張、根拠、論拠、反証。
- Status：確認済み、未検証、保留、棄却。
- Output conditions：結論、確度、適用範囲、他の論点との接続。
- Change history：何を、なぜ変更したか。

When B changes, check the issues that depend on B. Even if its conclusion stays the same, a change in confidence or scope may matter. 影響のないAはそのまま残し、保留や棄却の理由も保存する。

Humans decide the questions, boundaries, connections, and final acceptance. AI can investigate each issue, develop arguments, suggest counterarguments, and identify the impact of a change. 構造自体に問題があれば、黙って作り直すのではなく、理由と変更案を提示する。

五つの設計に対応させると、論理設計（logic design）は問いと命題の関係、論証設計（argument design）は主張・根拠・論拠、検証設計（validation design）は調査方法と判定基準を扱う。Persuasion design concerns presentation order and expression; visualization design concerns how diagrams communicate the relationships and explanation. 資料は蓄積した検討から切り出せばよい。

But we don't need a six-field management sheet just to decide what to eat for lunch. 管理にも費用がかかる。A change in the central question or market definition may require a full redesign. And unlike dominoes, real arguments can have multiple supporting pieces of evidence or shared assumptions.

この運用の効果はまだ検証していない。We could compare the amount of repeated research, the proportion of evidence reused, and the time required to settle key questions.

At first, I thought the problem was that AI kept rebuilding everything. Now I wonder whether part of the problem was that we had never defined the units in which our thinking should be preserved.

きれいで完璧な資料を毎回受け取るより、前回並べたドミノを生かしたい。Design the work for collaboration before dividing it up.

Then the next round of thinking can start where the last one ended.

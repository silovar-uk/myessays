---
id: modular-thinking-with-ai-2026
title: "思考をモジュール化する — Don't knock down all the dominoes"
subtitle: "Issue-based thinking, logical dependencies, and collaboration with AI"
created: "2026-12-15"
updated: "2026-12-15"
type: "Conceptual Paper"
status: "公開"
abstract: "A polished output is not necessarily progress. 論点を検討の単位として管理し、論点間の依存関係を明確にすることで、人間とAIが以前の検討を生かして協働する方法を考える。"
---

# 思考をモジュール化する — Don't knock down all the dominoes

## 1｜きれいに作り直すたびに、検討が失われる

AIと一緒に資料を作っていると、部分を変えたときに、全部を一から考え直してしまう節がある。

Imagine that we are developing a competitive strategy for a service. We have already studied competitors, identified customer frustrations, and formed a hypothesis about differentiation. Then we notice a problem with the way we classify customers.

分類を変えたいだけなのに、新しい資料構成が提示され、以前の調査結果や仮説の一部が見えなくなる。This is a hypothetical example, not a report of an actual project.

A cleaner document is not necessarily a better investigation. If we lose track of what we found, what remains unknown, and why we put an idea on hold, we may have to repeat the same work.

大事なのは、きれいで完璧な成果物より、適切な積み上げ。We should evaluate the quality of the output and the progress of the investigation separately.

## 2｜論点を書き出し、人間が転がす

First, define the central question. An issue is a specific question we need to answer in order to address that central question.

競争戦略なら、競合は何を提供しているか、顧客に満たされていない需要はあるか、その需要を自社が満たせるか、といった問いが候補になる。Place these questions in an issue tree（論点ツリー）that makes their hierarchical relationships clear.

Are these questions necessary? Are they at a similar level of detail? Should we replace one with a more useful question? こうした吟味を「論点を転がす」と呼びたい。

AI can generate alternatives, point out gaps, and offer different perspectives. But following a well-organized tree is not the same as building one yourself. どの問いを残すか、どう分解するか、相手にとっても必要かは、人間が自分で考えたい。

Keep the questions flexible during exploration and use agreed questions as the basis for validation. ただし前提が崩れた場合は、理由を記録して問い自体を見直す。

## 3｜論証の構造は、説明の順番ではない

Logical structure and presentation order are different things. 論点ツリーの段階では、説明の流れを最優先にしない。

Suppose we want to support the claim that we should launch a new service. We might examine three propositions: there is demand, we can gain a competitive advantage, and the business can be profitable.

紹介する順番は聞き手に合わせて変えられる。しかし、需要があるだけでは参入すべきだとはいえない。Even if all three conditions are necessary, they may not be sufficient. We must also consider risks and alternatives.

論証では、主張（claim）、根拠（evidence）、論拠（warrant）を対応させる。Evidence supports a claim; a warrant explains why that evidence justifies the claim. 顧客の不満を示す調査があっても、購買行動につながるかは支払意思や代替手段などに左右される。

An issue tree organizes questions. An argument structure shows how the answers, expressed as propositions, are supported. 複数の枝が同じ前提に依存するなら、その関係も記録する。A neat tree does not guarantee a sound argument.

説明の順番や納得感も大切だが、それは論証の妥当性を確認した上で考える。Logic should not be distorted to fit a compelling story.

## 4｜レゴからドミノへ――論理的な影響範囲を管理する

最初はレゴの比喩で考えた。Reuse the existing pieces instead of rebuilding everything from scratch.

But dominoes reveal another problem: changes can propagate. ある前提や結論を変更すると、それに依存する別の結論も再検討しなければならない。

そこで思考をモジュール化する（modularize our thinking）。A module is a unit that can be examined and revised somewhat independently, with its connections to other units clearly defined.

競合調査、顧客需要の検討、採算の検討を別々の単位にする。If the demand estimate changes, the revenue forecast and profitability assessment may need to change as well. But verified facts about competitors' prices and features may remain useful.

内部と接続条件を分けて管理する。Even if the conclusion stays the same, a change in the strength of the evidence or the scope of the claim may affect other modules. 結論・前提・確度・適用条件の差分を確認する。

The domino metaphor has limits. Real arguments are not always linear. Several pieces of evidence may support one claim, and a shared assumption may affect multiple branches. 実際の依存関係に沿って影響範囲を捉える必要がある。

## 5｜分担するためには、先に分担できる構造を作る

Collaboration requires more than assigning tasks. 人とAIが別々に検討しても、何を受け取り、何を検討し、何を返すのかが明確でなければ、結果を接続できない。

今後の運用案として、各論点に次の情報を記録したい。

| Item | What to record |
| --- | --- |
| 識別番号と問い | The question to be answered |
| Input conditions | 前提、依存する論点、定義 |
| 検討内容 | Hypotheses, claims, evidence, warrants, counterarguments |
| Status | 確認済み、未検証、保留、棄却 |
| 出力条件 | Provisional conclusion, confidence, scope, connection to the higher-level claim |
| Change history | 何を、なぜ変えたか |

Humans decide the central question, module boundaries, connections, and final acceptance. AI can help with additional research, arguments, counterarguments, and identifying what a change affects.

AIが構造上の問題を見つけたときには、黙って作り直すのではなく、理由と変更案を提示する。

When revising a module, identify the other issues that depend on it, directly or indirectly, and preserve unaffected work. 棄却した仮説や保留事項も、判断理由が将来役立つなら残す。

分担は、作業時間を減らすだけのものではない。It also defines who makes which decisions and where the results of each investigation are stored.

## 6｜思考の母艦を資料から論点へ移す

五つの設計に分けると、この考え方を実務に落とし込みやすい。

- 論理設計（Logic design）：decompose the central question and clarify relationships between propositions.
- 論証設計（Argument design）：主張・根拠・論拠を吟味し、反証も考える。
- 検証設計（Validation design）：decide what evidence is needed and what counts as a satisfactory answer.
- 説得設計（Persuasion design）：成立した論証を、受け手に合った順序で伝える。
- 視覚化設計（Visualization design）：choose diagrams and other visuals that reflect the logic and help communicate it.

Changing the structure of a document does not automatically require rebuilding the argument. 資料は、蓄積された論点と論証を目的に合わせて編集した成果物として扱う。

However, modularization also has a cost. For a small task, a simple issue list may be enough. A fundamental change in the central question or the definition of the market may require a broader redesign. その場合も、使える検討は引き継ぐ。The aim is better decisions, not preserving a structure for its own sake.

これはAIとの対話から生まれた運用仮説であり、効果を実測したものではない。We could test it by tracking repeated research, the reuse of previous evidence, and the time required to settle the key questions.

論点に則って考える。毎回レゴを作り替えない。If a domino needs to move, find out which other pieces are affected.

The goal is not simply to save the result of our thinking. It is to make sure that the next round of thinking can start where the last one ended.

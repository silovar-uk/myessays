---
id: harmonic-mean-why-reciprocals-matter
title: "なぜ平均速度は足して割るだけでは求められないのか――The Harmonic Mean"
subtitle: "English Mix｜Why reciprocals reveal the right average"
created: "2026-12-05"
updated: "2026-12-05"
type: "Research Essay・English Mix"
status: "公開"
tags: ["数学", "統計学", "データ分析", "守破離"]
keywords: ["調和平均","harmonic mean","reciprocal","HyperLogLog","F1 score"]
grow: 5
abstract: "Why is the average of 60 and 20 sometimes 30? 逆数、比率、外れ値、HyperLogLogから平均の設計を考える。"
---

# なぜ平均速度は足して割るだけでは求められないのか――The Harmonic Mean

You drive out at 60 km/h and return at 20 km/h. Is your average speed 40 km/h? 同じ道を片道60キロメートルずつ走るなら、正解は30 km/h。The arithmetic is fine; the choice of mean is not.

This puzzle leads to the harmonic mean（調和平均）. An average can be understood as replacing several values with one representative value while preserving something important. 何を保存するかで、選ぶべき平均が変わる。

## 第Ⅰ部　守：What does an average preserve?

### 1｜The arithmetic mean preserves the sum

Replace 2 and 8 with two identical numbers while keeping their sum at 10. The answer is 5 and 5. これが算術平均（arithmetic mean）。Equal-weight scores are a natural example.

But adding rates such as speeds does not automatically preserve total distance or total time. そこで、比率の分子と分母に立ち返る。

### 2｜Equal distances: average time per unit of distance

For a 60 km trip each way, the outbound leg at 60 km/h takes 1 hour. The return at 20 km/h takes 3 hours. Total distance is 120 km and total time is 4 hours. 平均速度は30 km/hである。

| Leg | Distance | Speed | Time |
| --- | ---: | ---: | ---: |
| Outbound | 60km | 60km/h | 1 hour |
| Return | 60km | 20km/h | 3 hours |
| Total | 120km | 30km/h | 4 hours |

The reciprocal of speed is time per kilometer. The two values are 1/60 and 1/20 hours per kilometer. Their arithmetic mean is 1/30, and taking the reciprocal gives 30 km/h. 逆数は、足し合わせるべき量へ変換する操作なのである。

### 3｜The harmonic mean is the reciprocal of the mean of reciprocals

For n positive numbers, the harmonic mean is n divided by the sum of their reciprocals. For two values a and b, H = 2ab/(a+b). 2と8ならH = 3.2となる。

| Type of mean | Mean of 2 and 8 | Example of preserved quantity |
| --- | ---: | --- |
| Arithmetic mean | 5 | Sum |
| Geometric mean | 4 | Product |
| Harmonic mean | 3.2 | Sum of reciprocals |

For positive values, harmonic mean ≤ geometric mean ≤ arithmetic mean, with equality when all values are equal. These belong to the power mean family at orders −1, 0 (a limit), and 1. Source: [Wolfram MathWorld, Harmonic Mean](https://mathworld.wolfram.com/HarmonicMean.html).

### 4｜The right mean depends on which quantity is equal

If r = a/b, the aggregate rate is total a divided by total b. Equal numerators give a harmonic mean; equal denominators give an arithmetic mean. If neither is equal, use the appropriate weights.

Drive for one hour at 60 km/h and one hour at 20 km/h, and the average is 40 km/h. 同じ速度でも、等距離のときとは違う。For arbitrary distances d and speeds v, overall speed is sum(d) / sum(d/v).

The word speed alone does not tell us which mean to choose. Add the original quantities and divide again. 公式を覚えるよりも、この原則を使う方が安全である。

## 第Ⅱ部　破：Outliers, robustness, and limits

### 5｜Large outliers matter less; tiny values matter more

Start with four values of 100 and change only the final value. The following calculations are rounded to two decimal places. すべて説明用の仮定値であり、実測ではない。

| Final value | Arithmetic | Geometric | Harmonic |
| ---: | ---: | ---: | ---: |
| 1 | 75.25 | 31.62 | 3.88 |
| 100 | 100.00 | 100.00 | 100.00 |
| 10,000 | 2,575.00 | 316.23 | 132.89 |
| 1,000,000 | 250,075.00 | 1,000.00 | 133.33 |

As the last value tends to infinity, the harmonic mean approaches only 400/3, or 133.33. Its reciprocal tends to zero. But when the last value approaches zero, so does the harmonic mean. 正の数に対する定義ではゼロの逆数は存在しない。Some applications use a limiting value of zero.

The harmonic mean is not universally resistant to outliers. It is asymmetric: large values have less influence, small values more. その性質が目的に合う場合に初めて有効になる。

### 6｜HyperLogLog uses harmonic averaging to tame rare large observations

HyperLogLog estimates the number of distinct items with little memory. It hashes items into groups and stores the largest position M of the first 1-bit in each group. Repeated occurrences of the same identifier do not change an already recorded maximum.

In 2007, Philippe Flajolet, Éric Fusy, Olivier Gandouet, and Frédéric Meunier presented an estimator based on the harmonic mean of 2^M, multiplied by the number of groups m and a correction factor α. The basic expression is α × m² / Σ2^(−M). Mそのものを調和平均するわけではない。

The paper compares relative standard errors of about 1.30/√m for LogLog and 1.04/√m for HyperLogLog. At equal m, that is about a 20% reduction, not a guaranteed error bound. Implementations may use additional corrections. Sources: [Flajolet et al. (2007), pp.129–130](https://algo.inria.fr/flajolet/Publications/FlFuGaMe07.pdf), [Meta Engineering (2018)](https://engineering.fb.com/2018/12/13/data-infrastructure/hyperloglog/).

### 7｜How could the choice of mean change estimation variance?

An abductive hypothesis is that if unusually large group observations drive variance, an averaging method that dampens them may stabilize estimation. The original paper supports this direction for HyperLogLog, not for arbitrary data.

A proposed test would use 10,000, 100,000, and 1,000,000 distinct identifiers with matching hash and grouping conditions. Repeat across seeds and measure bias, relative standard error, and root mean squared error. Calibrate each estimator rather than treating raw means as counts. この実験は未実施である。

A competing explanation is that unusually small observations could pull harmonic estimates downward. 外れ値に強いという標語だけでは足りない。The distribution and the target both matter.

## 第Ⅲ部　離：Designing averages across domains

### 8｜Acquisition cost depends on what is held equal

Imagine two ad campaigns, each costing ¥10,000, with 100 and 20 acquisitions. Their costs per acquisition are ¥100 and ¥500. The simple mean is ¥300, but the aggregate is ¥20,000 / 120 = ¥166.67. Equal budgets make this the harmonic mean.

If both campaigns acquire 20 customers, costs are ¥2,000 and ¥10,000, and the aggregate is ¥300. Real campaigns often have unequal budgets and acquisitions, so keep the underlying counts and spending. 平均済みの単価だけを保存しない。

### 9｜AI evaluation can reward balance rather than one strong score

Precision is the share of predicted positives that are actually positive. Recall is the share of actual positives that are detected. Their harmonic mean is called the F1 score（F1値）。

With 90% precision and 10% recall, the arithmetic mean is 50%, but F1 is 18%. If both are 50%, F1 is 50%. However, F1 does not directly account for true negatives, and false positives and false negatives may have different costs. Choose metrics and weights for the task. Source: [scikit-learn, F1 score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html).

### 10｜Could a harmonic mean help evaluate complementary capabilities?

Suppose we rate sports venues on audience attraction and operational ability. Scores of (60,60) and (100,20) both have an arithmetic mean of 60. Their harmonic means are 60 and 33.33. If both abilities are essential, harmonic scoring may be a candidate.

This is a proposed scoring design, not a validated method for identifying superior venues. Define comparable positive scales, the meaning of zero, weights, and complementarity. Test against outcomes such as utilization or profit, and compare with minimum thresholds or a minimum-score rule.

### 11｜Parallel circuits also add reciprocals

With two resistors in parallel, current has more than one path. Equivalent resistance is 1/(1/R1+1/R2), half the harmonic mean of the two resistances. For 2 and 8 ohms, it is 1.6 ohms. Source: [OpenStax, University Physics, resistors in parallel](https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel).

For speeds we add times; for parallel circuits we add conductances, the reciprocals of resistance. The mechanisms differ, but both transform the values into an additive quantity. 数式の類似は、因果関係の同一性を意味しない。

## Conclusion: Ask what you want to preserve before averaging

The tempting answer of 40 km/h comes from thinking an average is always addition followed by division. But the actual question is total distance divided by total time. Once we return to that question, the harmonic mean follows naturally.

Average scores, growth rates, acquisition costs, and estimated audience sizes answer different questions. Check the original quantities and units, decide what should be preserved and weighted, then choose a formula and test extreme cases.

Learning the harmonic mean is useful. Learning to ask what an average should represent is more durable. An average is not just post-processing; it is a design choice about what matters.

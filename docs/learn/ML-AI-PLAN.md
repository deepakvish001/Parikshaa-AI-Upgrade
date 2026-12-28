# ML aur AI: zero se research level tak (plan, 28 Dec 2026)

**Status: prastaav.** Owner ki haan baaki; abhi koi sawaal nahi likha. Tracker row 171 (170 PR #209 me hai).

Owner ne kaha: jaise DSA zero se ICPC level tak bana (S0–S13), waisa ML/AI ka poora raasta, sab apna.
Ye raasta M0–M14 hai: **15 stage, 111 chapter, 1,163 naye sawaal**.

## 1. Kahan se liya, kahan se nahi

- **Aadhar:** khule syllabus, kitaabein aur papers (§8). Inse sirf *kram aur vishay* liye, vaakya ya sawaal nahi.
- **TensorTonic se nahi:** unke Terms scraping, copy aur competing product ke liye istemal mana karte hain. Coordinator ne
  28 Dec ko unki public list, sitemap, llms.txt, robots aur terms dekhe (topics ki ginti ke liye), koi sawaal nahi khola.
  **Likhne wale session unki site na kholein.** Sigmoid ya Adam jaisa vishay sabka hai; statement, tests, kahani aur kram hamare.
- D2L ki kitaab CC BY-SA 4.0 hai: uska text ya chitra lene par wahi licence lagta hai, isliye text nahi lenge.

## 2. Kiske liye

| Learner | Kahan se kahan |
|---|---|
| Bilkul naya | Python track → M0 → M8 |
| GATE DA | M1–M6 (probability, linear algebra, calculus, ML); DSA aur DBMS hamare paas hain |
| Data scientist / analyst | M0, M3–M6, saath me SQL aur pandas |
| ML engineer | M4–M9, M12, M14 ke mocks |
| AI / LLM engineer | M7, M8, M10–M12 |
| Olympiad (InAIO, IOAI) aur research | poora, M14 tak |

## 3. Nau tarah ke sawaal

| Tarah | Learner kya karta hai | Jaanch | Judge aaj? |
|---|---|---|---|
| **Banao** | Ek function likho (jaise softmax) | jawab tolerance me | Haan (`numbers`, `json`) |
| **Nikaalo** | Gradient ya formula haath se, phir code | finite difference se milao | Haan |
| **Bug dhoondo** | Bigda hua training code theek karo | asli behaviour ke tests | Haan |
| **Bar paar karo** | Model train karo, hidden data par score laao | accuracy bar se upar | Haan (`custom` checker) |
| **Hisaab lagao** | Params, memory, KV cache, samay | exact number | Haan |
| **Curve padho** | Loss curve dekh kar bimari batao | MCQ | Haan |
| **Tukdon me banao** | Paper ya system 5–8 kadam me | har kadam ke tests | Haan; kadam jodne wala page naya |
| **Tez karo** | Wahi nateeja, kam time ya memory | time aur memory limit | Haan |
| **Race** | Anjaan data, sabse accha score | leaderboard | Score wala board naya |

"Judge aaj" code padh kar likha hai (`packages/runner/src/judge.ts`); pilot me asli judge par saabit karna hai.

## 4. Raasta ek nazar me

Level [PROBLEM-STANDARD.md](PROBLEM-STANDARD.md) §2 wale: L0 pehla kadam, L4 olympiad/research.

| Stage | Naam | Chapters | L0 · L1 · L2 · L3 · L4 | Naye sawaal |
|---|---|---|---|---|
| M0 | ML ke liye Python aur NumPy | 4 | 11 · 15 · 8 · 1 · 0 | 35 |
| M1 | Maths 1: vectors aur matrices | 6 | 8 · 16 · 21 · 10 · 1 | 56 |
| M2 | Maths 2: calculus aur optimisation | 6 | 5 · 13 · 23 · 15 · 4 | 60 |
| M3 | Maths 3: probability, statistics, information | 7 | 6 · 23 · 28 · 12 · 1 | 70 |
| M4 | Data aur naap | 7 | 6 · 24 · 28 · 11 · 0 | 69 |
| M5 | Classic ML 1: seedhi rekha se aage | 7 | 3 · 19 · 28 · 16 · 3 | 69 |
| M6 | Classic ML 2: trees, clusters, factors | 9 | 1 · 17 · 38 · 28 · 5 | 89 |
| M7 | Neural network zero se | 7 | 5 · 20 · 30 · 14 · 1 | 70 |
| M8 | Training ka hunar | 8 | 0 · 17 · 38 · 24 · 4 | 83 |
| M9 | Computer vision | 8 | 3 · 15 · 32 · 23 · 4 | 77 |
| M10 | Text aur sequences | 7 | 2 · 18 · 28 · 16 · 2 | 66 |
| M11 | Transformers aur LLM | 10 | 0 · 17 · 46 · 36 · 7 | 106 |
| M12 | LLM ko chalana aur AI apps | 9 | 0 · 14 · 41 · 32 · 6 | 93 |
| M13 | Generative models aur RL | 9 | 0 · 10 · 33 · 31 · 10 | 84 |
| M14 | Chhoti: olympiad, research, interview | 7 | 0 · 9 · 43 · 55 · 29 | 136 |
| | **Kul** | **111** | **50 · 247 · 465 · 324 · 77** | **1163** |

Dobara istemal (upar ki ginti me nahi): NumPy 50, pandas 70, Python 150, SQL 220 aur Maths 170 me se jo sahi baithe.

**Har chapter ka kram** (DSA jaisa): chhota lesson → 1 namoona → L0/L1 ke reps → asli sawaal → 1 bug → mila-jula. **Har stage ke ant me**
timed test (do set, 80% par pass), ek project aur pichhle stage ke sawaal ka dohraao.

**Ek dhaaga poore raaste me:** learner M7 me apna mini-PyTorch banata hai. M8–M13 ke sawaalon me wahi engine (hamara saaf roop)
driver ke saath milta hai. Isliye aakhir me GPT bhi usi cheez par chalta hai jo learner ne khud banana seekha.

## 5. Stage aur chapter

### M0. ML ke liye Python aur NumPy

*Code likhna aata hai, ab array me sochna.* Aadhar: Python track + NUMPY 50 + pandas 70 dobara istemal; yahan sirf ML ki aadatein.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M0.1 | Shapes padhna | axis, shape, dtype, galat shape ka error samajhna | 6 · 2 · 0 · 0 · 0 | 8 |
| M0.2 | Loop se vector tak | loop hatana, broadcasting, einsum ki pehli pehchaan | 2 · 5 · 3 · 0 · 0 | 10 |
| M0.3 | Floating point ke jaal | overflow, underflow, log-space, stable sum | 0 · 4 · 4 · 1 · 0 | 9 |
| M0.4 | Random aur seed | shuffle, sampling, dobara wahi nateeja | 3 · 4 · 1 · 0 · 0 | 8 |

**Stage ka project:** 50 line ka loop wala code vector me, 50 guna tez.

### M1. Maths 1: vectors aur matrices

*ML ki bhasha.* Aadhar: MML ch. 2–4, GATE DA linear algebra.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M1.1 | Vectors aur doori | dot product, norms, angle, cosine | 5 · 4 · 1 · 0 · 0 | 10 |
| M1.2 | Matrix ka matlab | multiply, transpose, linear map, rank | 3 · 5 · 2 · 0 · 0 | 10 |
| M1.3 | Equations hal karna | elimination, LU, inverse kab nahi | 0 · 4 · 4 · 1 · 0 | 9 |
| M1.4 | Projection aur least squares | orthogonal, Gram-Schmidt, QR, normal equation | 0 · 2 · 5 · 2 · 0 | 9 |
| M1.5 | Eigenvalues | power iteration, diagonalise, PSD, quadratic form | 0 · 1 · 5 · 3 · 0 | 9 |
| M1.6 | SVD aur low rank | best approximation, pseudo-inverse, condition number | 0 · 0 · 4 · 4 · 1 | 9 |

**Stage ka project:** Photo ko SVD se chhota karo, gunvatta naapo.

### M2. Maths 2: calculus aur optimisation

*Model seekhta kaise hai.* Aadhar: MML ch. 5 aur 7, GATE DA calculus.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M2.1 | Derivative ka matlab | slope, finite difference, chain rule | 4 · 5 · 1 · 0 · 0 | 10 |
| M2.2 | Gradient, Jacobian, Hessian | shape ke saath, haath se nikaalo phir check karo | 0 · 3 · 6 · 2 · 0 | 11 |
| M2.3 | Matrix calculus | quadratic, softmax, log-det ke gradient | 0 · 0 · 5 · 4 · 1 | 10 |
| M2.4 | Gradient descent | step size, convergence, zigzag, conditioning | 1 · 4 · 4 · 1 · 0 | 10 |
| M2.5 | Convexity aur constraints | Jensen, Lagrange, KKT, projection | 0 · 1 · 4 · 4 · 1 | 10 |
| M2.6 | Newton aur saathi | Newton, Gauss-Newton, conjugate gradient, L-BFGS | 0 · 0 · 3 · 4 · 2 | 9 |

**Stage ka project:** Kisi bhi function ka gradient checker.

### M3. Maths 3: probability, statistics, information

*Anishchit duniya me faisla.* Aadhar: MML ch. 6, GATE DA probability.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M3.1 | Ginti aur conditional probability | Bayes, independence, base-rate ka dhokha | 4 · 5 · 2 · 0 · 0 | 11 |
| M3.2 | Distributions | Bernoulli se Gaussian, mean, variance, sampling likhna | 2 · 5 · 3 · 0 · 0 | 10 |
| M3.3 | Kai variables | covariance, correlation, multivariate Gaussian | 0 · 3 · 5 · 2 · 0 | 10 |
| M3.4 | Estimation | MLE, MAP, bias, bootstrap, confidence interval | 0 · 3 · 5 · 2 · 0 | 10 |
| M3.5 | Hypothesis test aur A/B test | p-value, power, sample size, jaldi rokne ki galti | 0 · 3 · 5 · 3 · 0 | 11 |
| M3.6 | Information theory | entropy, KL, cross-entropy, mutual information | 0 · 3 · 4 · 2 · 0 | 9 |
| M3.7 | Simulation | Monte Carlo, importance sampling, MCMC | 0 · 1 · 4 · 3 · 1 | 9 |

**Stage ka project:** Ek delivery app ka A/B test shuru se faisle tak.

### M4. Data aur naap

*Asli duniya ka data ganda hota hai.* Aadhar: IOAI, InAIO ka evaluation hissa; pandas track.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M4.1 | Data saaf karna | missing, outlier, duplicate, galat unit | 3 · 5 · 2 · 0 · 0 | 10 |
| M4.2 | Features banana | scaling, encoding, bins, dates, text se features | 1 · 5 · 4 · 0 · 0 | 10 |
| M4.3 | Sahi batwara | train/val/test, stratified, group, time split | 1 · 4 · 4 · 1 · 0 | 10 |
| M4.4 | Leakage pakdo | nateeje ka raaz feature me chhupa ho | 0 · 2 · 5 · 3 · 0 | 10 |
| M4.5 | Classification ke metrics | precision, recall, ROC, PR, threshold, calibration | 1 · 4 · 5 · 2 · 0 | 12 |
| M4.6 | Ranking aur regression ke metrics | NDCG, MAP, MAE, quantile loss | 0 · 3 · 4 · 2 · 0 | 9 |
| M4.7 | Imbalance aur cost | UPI fraud jaisa 1:1000 data, cost matrix | 0 · 1 · 4 · 3 · 0 | 8 |

**Stage ka project:** Ek leak wali notebook me 5 galtiyan dhoondo.

### M5. Classic ML 1: seedhi rekha se aage

*Pehle asli models, library ke bina.* Aadhar: MML ch. 9 aur 12, CS229 ke vishay.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M5.1 | Linear regression | closed form, gradient descent, residual padhna | 2 · 5 · 3 · 0 · 0 | 10 |
| M5.2 | Regularisation | ridge, lasso, coordinate descent, bias-variance | 0 · 2 · 5 · 3 · 0 | 10 |
| M5.3 | Logistic aur softmax | log-loss, decision boundary, multi-class | 0 · 4 · 5 · 2 · 0 | 11 |
| M5.4 | Perceptron aur SVM | margin, hinge, dual, SMO | 0 · 2 · 4 · 4 · 1 | 11 |
| M5.5 | Kernels | kernel trick, RBF, kernel ridge, Gaussian process | 0 · 0 · 4 · 4 · 2 | 10 |
| M5.6 | Naive Bayes aur LDA/QDA | generative soch, smoothing | 0 · 3 · 4 · 1 · 0 | 8 |
| M5.7 | k-NN aur doori | curse of dimensionality, KD-tree | 1 · 3 · 3 · 2 · 0 | 9 |

**Stage ka project:** Ghar ke daam ka model, apna solver, hidden data par bar.

### M6. Classic ML 2: trees, clusters, factors

*Tabular data ka raja.* Aadhar: MML ch. 10–11, CS229 ke vishay.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M6.1 | Decision tree | entropy, gini, split dhoondna, pruning | 0 · 4 · 5 · 2 · 0 | 11 |
| M6.2 | Bagging aur random forest | bootstrap, OOB, feature importance | 0 · 1 · 5 · 3 · 0 | 9 |
| M6.3 | Boosting | AdaBoost, gradient boosting, second-order, histogram split | 0 · 0 · 4 · 5 · 3 | 12 |
| M6.4 | k-means aur dost | init, khaali cluster, k chunna, k-means++ | 1 · 4 · 4 · 2 · 0 | 11 |
| M6.5 | Aur clustering | hierarchical, DBSCAN, spectral | 0 · 1 · 4 · 4 · 0 | 9 |
| M6.6 | GMM aur EM | E-step, M-step, log-space, HMM | 0 · 0 · 4 · 4 · 2 | 10 |
| M6.7 | PCA aur t-SNE | variance, whitening, perplexity | 0 · 2 · 4 · 3 · 0 | 9 |
| M6.8 | Recommender | similarity, matrix factorisation, ALS, cold start | 0 · 2 · 4 · 3 · 0 | 9 |
| M6.9 | Time series | smoothing, AR, seasonality, backtest | 0 · 3 · 4 · 2 · 0 | 9 |

**Stage ka project:** Apna mini gradient booster, jo random forest ko haraye.

### M7. Neural network zero se

*Apna deep learning engine banao.* Aadhar: D2L Basics, CS231n A1.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M7.1 | Ek neuron | weights, bias, activation, decision | 4 · 4 · 1 · 0 · 0 | 9 |
| M7.2 | Forward pass | layers, batch, shapes, softmax ka stable roop | 1 · 5 · 3 · 0 · 0 | 9 |
| M7.3 | Backprop haath se | har layer ka backward, gradient check | 0 · 2 · 6 · 3 · 0 | 11 |
| M7.4 | Autograd scalar | graph, topological order, gradient jodna | 0 · 2 · 5 · 2 · 0 | 9 |
| M7.5 | Autograd tensor | broadcast ka ulta, matmul, indexing | 0 · 0 · 5 · 5 · 1 | 11 |
| M7.6 | Loss functions | MSE, BCE, CE, focal, label smoothing, contrastive | 0 · 4 · 5 · 2 · 0 | 11 |
| M7.7 | Poora training loop | batching, epoch, val, early stop, checkpoint | 0 · 3 · 5 · 2 · 0 | 10 |

**Stage ka project:** Apna mini-PyTorch: tensor, autograd, Module, SGD.

### M8. Training ka hunar

*Jo model seekh nahi raha, use theek karo.* Aadhar: D2L optimisation, CS231n A2.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M8.1 | Optimizers | momentum, RMSProp, Adam, AdamW, Muon jaisi nayi soch | 0 · 4 · 5 · 3 · 0 | 12 |
| M8.2 | Learning rate | warmup, cosine, LR finder, gradient clipping | 0 · 3 · 4 · 2 · 0 | 9 |
| M8.3 | Init aur signal | variance ka hisaab, vanishing, exploding | 0 · 1 · 4 · 3 · 1 | 9 |
| M8.4 | Normalisation | batch, layer, RMS, train aur eval ka farq | 0 · 2 · 5 · 3 · 0 | 10 |
| M8.5 | Regularisation | dropout, augmentation, mixup, weight averaging | 0 · 2 · 5 · 1 · 0 | 8 |
| M8.6 | Bug dhoondo 1 | galat shape jo chup-chaap broadcast ho | 0 · 3 · 5 · 2 · 0 | 10 |
| M8.7 | Bug dhoondo 2 | zero_grad, eval mode, double softmax, label khisakna | 0 · 2 · 6 · 4 · 0 | 12 |
| M8.8 | Bug dhoondo 3 | loss girta hai par model nahi seekhta: curve padh kar wajah | 0 · 0 · 4 · 6 · 3 | 13 |

**Stage ka project:** 20 bigde hue training run, har ek ki bimari pehchano.

### M9. Computer vision

*Machine dekhna kaise seekhti hai.* Aadhar: CS231n A1–A3, IOAI vision.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M9.1 | Image ek array hai | channels, resize, histogram, filter | 3 · 5 · 2 · 0 · 0 | 10 |
| M9.2 | Convolution | padding, stride, receptive field, tez roop | 0 · 3 · 5 · 3 · 0 | 11 |
| M9.3 | Conv ka backward aur pooling | im2col, transposed conv | 0 · 0 · 4 · 4 · 1 | 9 |
| M9.4 | CNN banao | LeNet se ResNet tak ke hisse, depthwise | 0 · 2 · 5 · 3 · 0 | 10 |
| M9.5 | Detection | IoU, NMS, anchors, box loss, mAP | 0 · 3 · 5 · 3 · 0 | 11 |
| M9.6 | Segmentation | Dice, mIoU, U-Net ke hisse | 0 · 1 · 4 · 2 · 0 | 7 |
| M9.7 | ViT aur self-supervised | patches, contrastive, DINO ki soch | 0 · 1 · 4 · 4 · 1 | 10 |
| M9.8 | Camera aur 3D | homography, pose, triangulation | 0 · 0 · 3 · 4 · 2 | 9 |

**Stage ka project:** Haath se likhe Devanagari ank pehchano, hidden photos par bar.

### M10. Text aur sequences

*Shabdon se number, number se arth.* Aadhar: D2L NLP, IOAI NLP.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M10.1 | Text saaf karna | Unicode, Hindi aur Hinglish tokens, normalise | 2 · 5 · 2 · 0 · 0 | 9 |
| M10.2 | Ginti wale model | bag of words, TF-IDF, BM25 | 0 · 4 · 4 · 1 · 0 | 9 |
| M10.3 | N-gram language model | smoothing, perplexity | 0 · 3 · 4 · 2 · 0 | 9 |
| M10.4 | Word embeddings | word2vec, negative sampling, GloVe | 0 · 1 · 5 · 3 · 0 | 9 |
| M10.5 | RNN, GRU, LSTM | gate, BPTT, padding aur masking | 0 · 2 · 5 · 4 · 0 | 11 |
| M10.6 | Tagging aur decoding | Viterbi, CRF, beam search, CTC | 0 · 0 · 4 · 5 · 2 | 11 |
| M10.7 | Text ke metrics | BLEU, ROUGE, edit distance, F1 | 0 · 3 · 4 · 1 · 0 | 8 |

**Stage ka project:** Hinglish review ka sentiment model.

### M11. Transformers aur LLM

*Attention se apna GPT.* Aadhar: CS336 A1, A3, A4; D2L attention.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M11.1 | Tokenizer | BPE train karo, tez banao, special tokens | 0 · 2 · 5 · 4 · 1 | 12 |
| M11.2 | Attention | scores, mask, multi-head, shape ka khel | 0 · 4 · 6 · 3 · 0 | 13 |
| M11.3 | Position | sinusoidal, RoPE, ALiBi, lamba context | 0 · 1 · 5 · 3 · 0 | 9 |
| M11.4 | Transformer block | pre-norm, SwiGLU, weight tying, param ginti | 0 · 3 · 5 · 2 · 0 | 10 |
| M11.5 | Attention ke roop | GQA, MLA, sliding window, sparse, linear | 0 · 0 · 4 · 5 · 2 | 11 |
| M11.6 | Sampling | temperature, top-k, top-p, min-p, beam | 0 · 4 · 4 · 2 · 0 | 10 |
| M11.7 | MoE aur state space | router, load balance, SSM scan | 0 · 0 · 3 · 5 · 2 | 10 |
| M11.8 | Pretraining ka data | dedup, quality filter, packing, mixing | 0 · 2 · 5 · 3 · 0 | 10 |
| M11.9 | Scaling laws | power law fit, compute budget, sahi size | 0 · 0 · 4 · 4 · 1 | 9 |
| M11.10 | Fine-tuning | LoRA, SFT mask, chat template, DPO, reward model | 0 · 1 · 5 · 5 · 1 | 12 |

**Stage ka project:** Apna tiny GPT: tokenizer se text likhne tak.

### M12. LLM ko chalana aur AI apps

*Model se product tak.* Aadhar: CS336 A2; papers (KV cache, speculative decoding, LoRA, RAG).

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M12.1 | KV cache | prefill, decode, memory ka hisaab, eviction | 0 · 2 · 5 · 3 · 0 | 10 |
| M12.2 | Batching aur scheduler | continuous batching, latency P99, SLO | 0 · 1 · 4 · 4 · 1 | 10 |
| M12.3 | Tez decoding | speculative, prefix cache, constrained JSON | 0 · 0 · 4 · 4 · 2 | 10 |
| M12.4 | Quantisation | int8, int4, per-channel, error naapna | 0 · 1 · 4 · 4 · 1 | 10 |
| M12.5 | Kai GPU, kaagaz par | data/tensor/pipeline parallel, all-reduce simulator | 0 · 0 · 4 · 5 · 2 | 11 |
| M12.6 | Retrieval aur RAG | chunking, vector index, HNSW, rerank | 0 · 3 · 5 · 3 · 0 | 11 |
| M12.7 | Agents | tool call parse, loop, memory, budget, guardrail | 0 · 3 · 5 · 2 · 0 | 10 |
| M12.8 | Eval | judge ka bias, pairwise, Elo, contamination | 0 · 2 · 5 · 3 · 0 | 10 |
| M12.9 | ML system design | feed, fraud, search: ginti aur trade-off | 0 · 2 · 5 · 4 · 0 | 11 |

**Stage ka project:** Apna chhota inference server ka simulator, P99 ke bar ke saath.

### M13. Generative models aur RL

*Banana aur khelna.* Aadhar: CS231n A3, D2L RL, Sutton & Barto.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M13.1 | Autoencoder aur VAE | reparameterise, ELBO | 0 · 1 · 4 · 3 · 0 | 8 |
| M13.2 | GAN aur flow | minimax, Wasserstein, change of variables | 0 · 0 · 3 · 4 · 1 | 8 |
| M13.3 | Diffusion | noise schedule, DDPM, DDIM, guidance | 0 · 1 · 4 · 5 · 2 | 12 |
| M13.4 | Score aur flow matching | SDE, ODE solver | 0 · 0 · 1 · 4 · 3 | 8 |
| M13.5 | Bandits | epsilon-greedy, UCB, Thompson | 0 · 3 · 4 · 1 · 0 | 8 |
| M13.6 | MDP | value aur policy iteration, Bellman | 0 · 3 · 5 · 2 · 0 | 10 |
| M13.7 | Bina model ke seekhna | Monte Carlo, TD, SARSA, Q-learning, DQN | 0 · 2 · 5 · 3 · 0 | 10 |
| M13.8 | Policy gradient | REINFORCE, GAE, PPO, GRPO | 0 · 0 · 4 · 5 · 2 | 11 |
| M13.9 | Planning | MCTS, PUCT, self-play | 0 · 0 · 3 · 4 · 2 | 9 |

**Stage ka project:** Ludo ya chhote Go board ka agent, jo random aur greedy ko haraye.

### M14. Chhoti: olympiad, research, interview

*ICPC jaisa aakhri padaav.* Aadhar: IOAI aur InAIO ka dhaancha; papers.

| # | Chapter | Kya aayega | L0 · L1 · L2 · L3 · L4 | Kul |
|---|---|---|---|---|
| M14.1 | Anjaan data par race | metric diya, data naya, 3 ghante | 0 · 0 · 5 · 8 · 5 | 18 |
| M14.2 | Olympiad theory | proof aur hisaab wale sawaal | 0 · 0 · 5 · 7 · 4 | 16 |
| M14.3 | Paper se code | sirf method section padh kar banao, tukdon me | 0 · 0 · 4 · 10 · 8 | 22 |
| M14.4 | Research ki nazar | ablation padho, galat claim pakdo | 0 · 0 · 4 · 6 · 3 | 13 |
| M14.5 | Tez aur sasta | wahi nateeja kam time, memory, data me | 0 · 0 · 3 · 6 · 4 | 13 |
| M14.6 | ML coding mocks | 60 minute, ek implement, ek bug | 0 · 4 · 12 · 8 · 0 | 24 |
| M14.7 | Mixed ladder | topic bataye bina | 0 · 5 · 10 · 10 · 5 | 30 |

**Stage ka project:** Final: 5 ghante ki team race, 3 log, hidden test.

## 6. Ek sawaal kaisa hoga (hamara namoona)

**"Fraud ka alarm" (M4.5, L2, Bar paar karo ka chhota bhai).** Ek payment app ke paas har transaction ka score hai. 1,000 me 1 fraud hai. Ek
fraud chhootne ka nuksaan ₹5,000, ek galat alarm ka ₹20. Aisa threshold chuno jisse kul nuksaan sabse kam ho; barabari par bada threshold.

- Sahi: scores sort karke ek baar chalna, O(n log n). Brute: har threshold par poori ginti.
- Galat solutions jo tests ko pakadne hain: threshold 0.5 maan lena; accuracy badhana; barabar scores ko tod dena; sab ko theek maanne wala
  option bhool jaana.
- Chhupe tests: sab scores barabar, ek bhi fraud nahi, sab fraud, sirf ek row, bahut bada input.

Har sawaal me: English + Hinglish statement aur editorial, reference, plain Python me brute, 2–4 galat solution, generator, validator. ML ke
liye do niyam aur: **(a)** tolerance statement me likhi ho, aur galat formula us tolerance se bahar gire; **(b)** training wale sawaal me seed
tay ho, aur bar reference ke score se itna neeche ho ki sahi tareeka hamesha paas ho, baseline kabhi nahi.

## 7. Judge par naap aur platform me kya chahiye

28 Dec ko container me naapa (NumPy 2.4.6, 1 thread, Python 3.13; asli judge par Python 3.11 aur gVisor hai, wahan dheema hoga):

| Kaam | Samay | Nateeja |
|---|---|---|
| `import numpy` | 0.23 s | |
| MLP, 3-class spiral, 1,200 step, apna autograd | 0.7 s | hidden accuracy 100% |
| Tiny GPT, 57 hazaar params, 800 step (6 ank sort karna) | 14 s | poora jawab 93% baar sahi |

Matlab: M0–M10 ka zyada hissa aaj ke judge ke time me aata hai. GPT ka poora training ek submit me nahi: wahan train kiye hue weights denge aur learner
ke hisse jaanchenge. Judge ki seema: ek test ko 10 s aur 1 GB, input 1 MB, ek submit me 100 tests.

| Chahiye | Kab | Kya karna hai |
|---|---|---|
| Kuch naya nahi | M0–M8 | content aur driver bas |
| Weights/data ki file | M9–M11 | 1 MB se badi cheez ke liye runner me padhne wali file |
| PyTorch (CPU) | M8 ke baad, alag track | alag runner image; size aur import ka samay pehle naapo |
| Kadam wale project, score board | M12–M14 | naya page; contest ka dhaancha maujood |
| GPU, CUDA | abhi nahi | roz ka kharch aur alag suraksha; pehle learners aayein |

## 8. Aadhar ki list

- IOAI ka official syllabus [2026](https://ioai-official.org/wp-content/uploads/2025/10/Syllabus.pdf) aur
  [2027](https://ioai-official.org/wp-content/uploads/2026/11/IOAI_Syllabus.pdf); Bharat ka [InAIO](https://india.acm.org/education/inaio)
- GATE 2027 Data Science & AI (IIT Madras): 7 hisse. Coaching sites ke saar se dekha; likhne se pehle official PDF se milana hai
- [Stanford CS336](https://cs336.stanford.edu/spring2025) (LM zero se: 5 assignment), [CS231n](https://cs231n.github.io/) (vision: 3 assignment), CS229
- [Dive into Deep Learning](https://d2l.ai/); Mathematics for Machine Learning (Deisenroth, Faisal, Ong); Sutton & Barto
- Papers: har M9–M14 chapter ke brief me us chapter ke 2–4 asli paper ke naam

Ye syllabus search ke saar se dekhe, poore PDF nahi khole (is environment ka network unhe rokta hai). Har stage likhne se pehle uska
chapter card asli document se milana hai.

## 9. Kram

| Tukda | Kya | Done kab |
|---|---|---|
| **P: pilot** | 12 sawaal, M0–M11 se, L0–L3, chhe tarah ke | asli judge par reference paas, har galat solution fail, owner ne khol kar dekha |
| **W1** | M0–M4 | GATE DA ki maths aur data; stage tests |
| **W2** | M5–M8 | mini-PyTorch poora; "Bug dhoondo" track |
| **W3** | M9–M11 | tiny GPT project |
| **W4** | M12–M14 | mocks, pehli ML race |

## 10. Owner ke faisle

1. **Pilot shuru karein?** Salah: haan, 12 sawaal.
2. **Pehle kaun?** Salah: ML engineer aur placement wale; GATE DA ki maths W1 me aur ML W2 me saath nikal aati hai.
3. **Lessons kaun likhega?** Salah: DSA jaisa hi, hum draft, owner ki jaanch.
4. **PyTorch kab?** Salah: W2 ke baad. Tab tak apna engine.

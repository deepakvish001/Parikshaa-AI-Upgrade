# "Mandi prices" lab ka asli data, asli output aur asli jaanch. Chalana: python3 docs/learn/mock-v7/tools/build-lab.py (numpy, pandas chahiye).
# Har jawab (sahi aur galat) sach me pandas par chalta hai; page wahi dikhata hai jo yahan nikla. Daam banaye hue hain.
import ast, io, json, os
import numpy as np, pandas as pd

HERE = os.path.dirname(os.path.abspath(__file__))
MANDI = [('Lasalgaon', 'Maharashtra', 0), ('Pimpalgaon', 'Maharashtra', 60), ('Kolar', 'Karnataka', 260), ('Hubballi', 'Karnataka', 150), ('Indore', 'Madhya Pradesh', -90), ('Mandsaur', 'Madhya Pradesh', -160), ('Azadpur', 'Delhi', 420)]
CROP = {'Onion': (1650, [1.02, .9, .78, .7, .74, .86, .98, 1.12, 1.34, 1.62, 1.78, 1.4]), 'Tomato': (1400, [.8, .75, .8, .9, 1.1, 1.5, 1.9, 1.5, 1.1, 1, .95, .85]), 'Potato': (1200, [.8, .75, .8, .9, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.2, 1]), 'Garlic': (7200, [1.2, 1.1, .8, .75, .8, .85, .9, .95, 1, 1.05, 1.1, 1.15])}

def make(seed, n, extra=()):
    r = np.random.default_rng(seed); M = MANDI + list(extra)
    day = pd.Timestamp('2025-01-01') + pd.to_timedelta(np.sort(r.integers(0, 365, n)), 'D'); m = r.integers(0, len(M), n); c = r.choice(list(CROP), n, p=[.4, .25, .22, .13])
    price = np.array([CROP[k][0] * CROP[k][1][d.month - 1] + M[i][2] for k, d, i in zip(c, day, m)]) * r.normal(1, .11, n)
    df = pd.DataFrame({'date': day, 'mandi': [M[i][0] for i in m], 'state': [M[i][1] for i in m], 'crop': c, 'price': (price / 10).round() * 10, 'arrivals': np.clip(r.gamma(2.2, 190, n), 5, None).round().astype(int)})
    df.loc[r.random(n) < .041, 'price'] = np.nan
    return df

DF, HID = make(7, 12000), make(91, 3000, [('Solapur', 'Maharashtra', 40)])

def show(v):
    if v is None: return None
    if isinstance(v, pd.DataFrame):
        d = v if len(v) <= 8 else pd.concat([v.head(4), v.tail(4)]); f = lambda x: 'NaN' if pd.isna(x) else x.strftime('%Y-%m-%d') if isinstance(x, pd.Timestamp) else f'{x:.1f}' if isinstance(x, float) else str(x)
        return {'k': 'df', 'cols': list(map(str, d.columns)), 'idx': [str(i) for i in d.index], 'rows': [[f(x) for x in row] for row in d.itertuples(index=False)], 'n': len(v), 'm': v.shape[1], 'cut': len(v) > 8}
    return {'k': 'txt', 't': str(v) if isinstance(v, (pd.Series, pd.Index)) else repr(v.item() if isinstance(v, np.generic) else v)}

# Ek cell chalao: aakhri pankti ka jawab, print, ya galti ka asli sandesh
def run(src, env):
    out = io.StringIO(); env['print'] = lambda *a: print(*a, file=out)
    try:
        t = ast.parse(src); last = t.body.pop() if t.body and isinstance(t.body[-1], ast.Expr) else None
        exec(compile(t, 'cell', 'exec'), env); v = eval(compile(ast.Expression(last.value), 'cell', 'eval'), env) if last else None
        return {'k': 'txt', 't': out.getvalue().rstrip()} if out.getvalue() else show(v)
    except Exception as x: return {'k': 'err', 'n': type(x).__name__, 't': str(x)}

kind = lambda v: 'DataFrame' if isinstance(v, pd.DataFrame) else 'Series' if isinstance(v, pd.Series) else type(v).__name__
shape = lambda v: f'{len(v):,} rows, {v.shape[1]} columns' if isinstance(v, pd.DataFrame) else f'{len(v):,} values' if isinstance(v, pd.Series) else ''
def near(a, b): return a.reset_index(drop=True).equals(b.reset_index(drop=True)) if not pd.api.types.is_float_dtype(b) else np.allclose(a.astype(float), b.astype(float), atol=.01, equal_nan=True)
# Judge jaisa milaan: pehli galti saaf shabdon me
def diff(name, got, want):
    if got is None: return f'`{name}` was not made. The cell stopped before it.'
    if kind(got) != kind(want): return f'`{name}` is a {kind(got)}. It should be a {kind(want)}.' + (' You kept the True and False answers, not the rows.' if isinstance(got, pd.Series) and got.dtype == bool else '')
    if isinstance(want, pd.DataFrame):
        miss = [c for c in want.columns if c not in got.columns]
        if miss: return f'The column `{miss[0]}` is missing.'
        if list(got.columns) != list(want.columns): return f'The columns are in another order. You have {", ".join(got.columns)}.'
    if len(got) != len(want): return f'`{name}` has {len(got):,} rows. It should have {len(want):,}.'
    for c in (want.columns if isinstance(want, pd.DataFrame) else [None]):
        a, b = (got, want) if c is None else (got[c], want[c])
        if not near(a, b):
            i = next(i for i in range(len(b)) if not (pd.isna(a.iloc[i]) and pd.isna(b.iloc[i])) and (pd.isna(a.iloc[i]) or pd.isna(b.iloc[i]) or abs(a.iloc[i] - b.iloc[i]) > .01)); where = f'month {b.index[i]}' if c is None else f'row {b.index[i]}, `{c}`'
            return f'At {where} you have {a.iloc[i]:,.1f}. It should be {b.iloc[i]:,.1f}.'
    return ''

IS = 'df["price"].isna().sum()'
ACT = [  # id, variable, [[button ka naam, code], ...]; pehla hamesha sahi
 ('a1', 'onion', [['Right answer', 'onion = df[df["crop"] == "Onion"]\nonion.head(3)'], ['Small o', 'onion = df[df["crop"] == "onion"]\nonion.head(3)'], ['Only the test', 'onion = df["crop"] == "Onion"\nonion.head(3)']]),
 ('a2', 'two', [['Right answer', 'two = onion[onion["state"].isin(["Maharashtra", "Karnataka"])]\ntwo.shape'], ['With or', 'two = onion[onion["state"] == "Maharashtra" or onion["state"] == "Karnataka"]\ntwo.shape'], ['Mandi names by hand', 'two = onion[onion["mandi"].isin(["Lasalgaon", "Pimpalgaon", "Kolar", "Hubballi"])]\ntwo.shape']]),
 ('a3', 'short', [['Right answer', 'short = two[["date", "mandi", "price"]]\nshort.head(3)'], ['Another order', 'short = two[["mandi", "date", "price"]]\nshort.head(3)'], ['One bracket', 'short = two["date", "mandi", "price"]\nshort.head(3)']]),
 ('a4', 'high', [['Right answer', 'high = onion[(onion["price"] > 3000) & (onion["arrivals"] < 200)]\nhigh.head(3)'], ['No brackets', 'high = onion[onion["price"] > 3000 & onion["arrivals"] < 200]\nhigh.head(3)'], ['Or, not and', 'high = onion[(onion["price"] > 3000) | (onion["arrivals"] < 200)]\nhigh.head(3)']]),
 ('a5', '', [['Find it', 'high["price"].max()']]),
 ('a6', '', [['Count them', IS]]),
 ('a7', 'clean', [['Right answer', 'clean = df.copy()\nusual = clean.groupby(["mandi", "crop"])["price"].transform("mean")\nclean["price"] = clean["price"].fillna(usual)\nclean["price"].isna().sum()'], ['One mean for all', 'clean = df.copy()\nclean["price"] = clean["price"].fillna(clean["price"].mean())\nclean["price"].isna().sum()'], ['Drop the rows', 'clean = df.dropna()\nclean["price"].isna().sum()']]),
 ('a8', 'monthly', [['Right answer', 'only = clean[clean["crop"] == "Onion"]\nmonthly = only.groupby(only["date"].dt.month)["price"].mean()\nmonthly.round()'], ['Every crop', 'monthly = clean.groupby(clean["date"].dt.month)["price"].mean()\nmonthly.round()'], ['Sum, not mean', 'only = clean[clean["crop"] == "Onion"]\nmonthly = only.groupby(only["date"].dt.month)["price"].sum()\nmonthly.round()']]),
]
buf = io.StringIO(); DF.info(buf=buf)
env, hid = {'pd': pd, 'df': DF}, {'pd': pd, 'df': HID}; out = {'given': {'g1': None, 'g2': show(DF.head()), 'g3': {'k': 'txt', 't': buf.getvalue().rstrip()}}, 'act': {}}
for id, var, opts in ACT:
    res = []; right = None
    for i, (name, src) in enumerate(opts):
        a, b = dict(env), dict(hid); before = set(a); o = run(src, a); run(src, b)
        if i == 0: right, rh = a.get(var), b.get(var)
        made = [[k, kind(a[k]), shape(a[k])] for k in a if k not in before and k not in ('print', '__builtins__')]
        d1 = diff(var, a.get(var), right) if var else ''; d2 = diff(var, b.get(var), rh) if var and not d1 else ''
        res.append({'n': name, 's': src, 'o': o, 'v': made, 'bad': d1, 'hid': d2})
        if i == 0: keep = (a, b)
    assert not res[0]['bad'] and not res[0]['hid'], id; assert all(r['bad'] or r['hid'] for r in res[1:]), id
    env, hid = keep; out['act'][id] = res
m = env['monthly']; out['chart'] = [round(float(x)) for x in m]; out['size'] = f'{len(DF):,}'; out['miss'] = int(DF['price'].isna().sum()); out['top'] = int(env['high']['price'].max()); out['peak'] = int(m.idxmax()); out['pandas'] = pd.__version__
out['kb'] = round(len(DF.to_csv(index=False)) / 1024)
open(os.path.join(HERE, '..', 'labs-run.js'), 'w').write('// Asli pandas ke output. Banaya gaya: tools/build-lab.py\nwindow.LABRUN = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
for k, v in out['act'].items():
    for r in v: print(k, r['n'], '|', r['bad'] or r['hid'] and 'HIDDEN: ' + r['hid'] or 'ok', '|', json.dumps(r['o'])[:170])
print({k: out[k] for k in ('chart', 'size', 'miss', 'top', 'peak', 'pandas', 'kb')})

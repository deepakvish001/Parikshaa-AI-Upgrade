#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
struct Node {
    int child[2] = {0, 0};
    int top = -1;
    int many = 0;
};
static void addValue(vector<Node>& t, int value, int count, int ways) {
    int node = 1;
    for (int bit = 29; bit >= 0; bit--) {
        int b = (value >> bit) & 1;
        if (!t[node].child[b]) {
            t[node].child[b] = t.size();
            t.push_back(Node());
        }
        node = t[node].child[b];
        if (count > t[node].top) {
            t[node].top = count;
            t[node].many = ways;
        } else if (count == t[node].top) {
            t[node].many = (t[node].many + ways) % MOD;
        }
    }
}

pair<int, int> bestSpells(const vector<int>& a, int K) {
    vector<Node> t(2);
    t.reserve(30 * (a.size() + 1) + 2);
    addValue(t, 0, 0, 1);
    int prefix = 0, count = 0, ways = 0;
    for (int x : a) {
        prefix ^= x;
        int best = -1;
        long long total = 0;
        auto take = [&](int n) {
            if (t[n].top > best) {
                best = t[n].top;
                total = t[n].many;
            } else if (t[n].top == best) {
                total += t[n].many;
            }
        };
        int node = 1;
        for (int bit = 29; bit >= 0 && node; bit--) {
            int p = (prefix >> bit) & 1;
            if ((K >> bit) & 1) {
                node = t[node].child[p ^ 1];
            } else {
                int whole = t[node].child[p ^ 1];
                if (whole) take(whole);
                node = t[node].child[p];
            }
        }
        if (node) take(node);
        if (best >= 0) {
            count = best + 1;
            ways = total % MOD;  // viz: take
            addValue(t, prefix, count, ways);
        } else {
            count = 0;
            ways = 0;  // viz: none
        }
    }
    return {count, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K;
    cin >> n >> K;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [count, ways] = bestSpells(a, K);
    cout << count << ' ' << ways << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

struct Group {
    long long w, r, s;
};

// every group of the pahalwans in [low, high), in increasing order of weight
vector<Group> groups(int low, int high, const vector<long long>& weight, const vector<long long>& rotis, const vector<long long>& strength) {
    vector<Group> out{{0, 0, 0}};
    for (int i = low; i < high; i++) {
        vector<Group> with = out, merged(out.size() * 2);
        for (auto& g : with) g.w += weight[i], g.r += rotis[i], g.s += strength[i];
        std::merge(out.begin(), out.end(), with.begin(), with.end(), merged.begin(), [](const Group& a, const Group& b) { return a.w < b.w; });
        out.swap(merged);
    }
    return out;
}

long long bestStrength(int n, long long W, long long R, const vector<long long>& weight, const vector<long long>& rotis, const vector<long long>& strength) {
    vector<Group> left = groups(0, n / 2, weight, rotis, strength);
    vector<Group> right = groups(n / 2, n, weight, rotis, strength);
    vector<long long> keys;
    for (auto& g : right) keys.push_back(g.r);
    sort(keys.begin(), keys.end());
    int size = keys.size(), added = 0;
    vector<long long> tree(size + 1, 0);
    long long best = 0;
    for (int k = (int)left.size() - 1; k >= 0; k--) {
        Group g = left[k];
        if (g.w > W || g.r > R) continue;
        while (added < size && right[added].w <= W - g.w) {
            int i = lower_bound(keys.begin(), keys.end(), right[added].r) - keys.begin() + 1;
            for (; i <= size; i += i & -i) tree[i] = std::max(tree[i], right[added].s);
            added++;
        }
        long long extra = 0;
        for (int i = upper_bound(keys.begin(), keys.end(), R - g.r) - keys.begin(); i > 0; i &= i - 1) extra = std::max(extra, tree[i]);
        best = std::max(best, (long long)(int)(g.s + extra));
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long W, R;
    cin >> n >> W >> R;
    vector<long long> weight(n), rotis(n), strength(n);
    for (int i = 0; i < n; i++) cin >> weight[i] >> rotis[i] >> strength[i];
    cout << bestStrength(n, W, R, weight, rotis, strength) << '\n';
    return 0;
}

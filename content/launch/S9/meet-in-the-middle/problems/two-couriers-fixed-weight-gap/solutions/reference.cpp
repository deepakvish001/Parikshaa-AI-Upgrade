#include <bits/stdc++.h>
using namespace std;

// for one half: (difference Bittu - Aman, total carried), sorted
vector<pair<long long, long long>> shares(const vector<long long>& w, int from, int to) {
    vector<pair<long long, long long>> list = {{0, 0}};
    for (int p = from; p < to; p++) {
        long long x = w[p];
        vector<pair<long long, long long>> aman, bittu, two, three;
        for (auto& e : list) {
            aman.push_back({e.first - x, e.second + x});
            bittu.push_back({e.first + x, e.second + x});
        }
        two.resize(list.size() * 2);
        merge(aman.begin(), aman.end(), list.begin(), list.end(), two.begin());
        three.resize(list.size() * 3);
        merge(two.begin(), two.end(), bittu.begin(), bittu.end(), three.begin());
        list.swap(three);
    }
    return list;
}
long long heaviestShare(int n, const vector<long long>& w, long long d) {
    auto left = shares(w, 0, n / 2);
    auto right = shares(w, n / 2, n);
    long long best = -1;
    int j = (int)right.size() - 1;
    for (auto& e : left) {
        long long need = d - e.first;  // viz: pair
        while (j >= 0 && right[j].first > need) j--;
        if (j >= 0 && right[j].first == need) best = max(best, e.second + right[j].second);
    }
    return best;
}

int main() {
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << heaviestShare(n, w, d) << '\n';
    return 0;
}

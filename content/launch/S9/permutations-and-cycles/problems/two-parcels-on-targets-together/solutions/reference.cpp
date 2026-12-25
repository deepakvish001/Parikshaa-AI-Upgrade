#include <bits/stdc++.h>
using namespace std;

long long solvePair(long long d1, long long len1, long long d2, long long len2) {
    long long g = len1, rest = len2, x0 = 1, x1 = 0;
    while (rest) {
        long long k = g / rest, t = g - k * rest;
        g = rest;
        rest = t;
        t = x0 - k * x1;
        x0 = x1;
        x1 = t;
    }
    if ((d2 - d1) % g) return -1;
    long long step = len2 / g;
    long long k = (d2 - d1) / g % step * (x0 % step) % step;
    if (k < 0) k += step;
    return d1 + len1 * k;
}

// p is 1-indexed; asks holds {a, x, b, y}. Return the nights.
vector<long long> meetingNights(int n, const vector<int>& p, const vector<array<int, 4>>& asks) {
    vector<int> cycle(n + 1, 0), place(n + 1, 0), size(1, 0);
    for (int start = 1; start <= n; start++) {
        if (cycle[start]) continue;
        int number = size.size(), length = 0;
        for (int at = start; !cycle[at]; at = p[at]) {
            cycle[at] = number;
            place[at] = length;  // viz: walk
            length++;
        }
        size.push_back(length);
    }
    vector<long long> answers;
    for (const auto& ask : asks) {
        int a = ask[0], x = ask[1], b = ask[2], y = ask[3];
        if (cycle[a] != cycle[x] || cycle[b] != cycle[y]) {
            answers.push_back(-1);
            continue;
        }
        int len1 = size[cycle[a]], len2 = size[cycle[b]];
        answers.push_back(solvePair((place[x] - place[a] + len1) % len1, len1, (place[y] - place[b] + len2) % len2, len2));
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    vector<array<int, 4>> asks(q);
    for (auto& ask : asks)
        for (int& v : ask) cin >> v;
    for (long long t : meetingNights(n, p, asks)) cout << t << '\n';
    return 0;
}

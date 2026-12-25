#include <bits/stdc++.h>
using namespace std;

// p[i] is given for i = 1..n. Return one answer for each k in ks.
vector<int> swapsNeeded(int n, const vector<int>& p, const vector<long long>& ks) {
    vector<char> done(n + 1, 0);
    vector<int> count_of(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int length = 0;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            length++;  // viz: walk
        }
        count_of[length]++;
    }
    vector<pair<int, int>> groups;
    for (int x = 1; x <= n; x++)
        if (count_of[x]) groups.push_back({x, count_of[x]});
    vector<int> answer;
    for (long long k : ks) {
        int rings = 0;
        static vector<int> every;
        if (every.empty())
            for (auto& g : groups) every.insert(every.end(), g.second, g.first);
        for (int len : every) rings += __gcd(len, (int)(k % len));
        answer.push_back(n - rings);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1);
    vector<long long> ks(q);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (auto& k : ks) cin >> k;
    for (int x : swapsNeeded(n, p, ks)) cout << x << ' ';
    cout << '\n';
    return 0;
}

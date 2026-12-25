#include <bits/stdc++.h>
using namespace std;

// p[i] is the tag of shelf i, 1-indexed. Return the fewest swaps.
int fewestSwaps(int n, int s, const vector<int>& p) {
    vector<char> seen(n + 1, 0);
    vector<int> copies(n + 1, 0), lengths;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            length++;  // viz: walk
        }
        copies[length]++;
        lengths.push_back(length);
    }
    sort(lengths.rbegin(), lengths.rend());
    int total = 0, m = 0;
    while (total < s) total += lengths[m++];
    vector<int> least(s + 1, n + 1);
    least[0] = 0;
    for (int length = 1; length <= s; length++) {
        int left = copies[length];
        for (int pack = 1; left > 0; pack *= 2) {
            int take = pack < left ? pack : left;
            left -= take;
            long long weight = 1LL * take * length;
            for (long long v = s; v >= weight; v--)
                if (least[v - weight] + take < least[v]) least[v] = least[v - weight] + take;
        }
    }
    return least[s] <= m ? m - 1 : m;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<int> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    cout << fewestSwaps(n, s, p) << '\n';
    return 0;
}

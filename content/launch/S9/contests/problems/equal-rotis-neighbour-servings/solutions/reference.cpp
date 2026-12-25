#include <bits/stdc++.h>
using namespace std;

long long fewestServings(int n, const vector<long long>& rotis) {
    long long s = 0, least = 0, total = 0, oddPairs = 0;
    for (int i = 1; i < n; i++) {
        s = rotis[i - 1] - s;  // viz: pair
        total += s;
        if (i % 2 == 1) {
            oddPairs++;
            least = std::max(least, s);
        } else if (s > 0) {
            return -1;
        }
    }
    long long last = rotis[n - 1] - s;
    long long top = *max_element(rotis.begin(), rotis.end());
    long long level;
    if (n % 2 == 0) {
        if (last != 0) return -1;
        level = std::max(least, top);
    } else {
        level = last;
        if (level < least || level < top) return -1;
    }
    return oddPairs * level - total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> rotis(n);
    for (auto& x : rotis) cin >> x;
    cout << fewestServings(n, rotis) << '\n';
    return 0;
}

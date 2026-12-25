#include <bits/stdc++.h>
using namespace std;

long long totalOdd(int n, const vector<int>& g) {
    int size = *max_element(g.begin(), g.end()) + 1;
    vector<int> last(size, 0), isOdd(size, 0);
    vector<long long> odd(size, 0);
    for (int i = 1; i <= n; i++) {
        int x = g[i - 1];
        if (isOdd[x]) odd[x] += i - last[x];
        isOdd[x] ^= 1;
        last[x] = i;  // viz: card
    }
    long long total = 0;
    for (int x = 1; x < size; x++) {
        if (isOdd[x]) odd[x] += n + 1 - last[x];
        total += (int)odd[x] * (n + 1 - (int)odd[x]);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> g(n);
    for (int& x : g) cin >> x;
    cout << totalOdd(n, g) << '\n';
    return 0;
}

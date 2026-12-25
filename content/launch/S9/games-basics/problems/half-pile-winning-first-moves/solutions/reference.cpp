#include <bits/stdc++.h>
using namespace std;

// Return the number of winning first moves.
int countWinningTakes(const vector<long long>& a) {
    vector<long long> numbers;
    long long total = 0;
    for (long long x : a) {
        long long y = x + 1;
        while (y % 2 == 0) y /= 2;
        long long g = (y - 1) / 2;
        numbers.push_back(g);
        total ^= g;  // viz: xor
    }
    if (total == 0) return 0;
    int result = 0;
    for (size_t i = 0; i < a.size(); i++)
        result += 2 * (numbers[i] ^ total) + 1 <= a[i];  // viz: test
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    cout << countWinningTakes(a) << '\n';
    return 0;
}

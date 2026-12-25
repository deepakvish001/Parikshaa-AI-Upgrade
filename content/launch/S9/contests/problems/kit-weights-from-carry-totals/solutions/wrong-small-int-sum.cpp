#include <bits/stdc++.h>
using namespace std;

// Return the weights, or an empty vector if impossible.
vector<long long> kitWeights(long long c, const vector<long long>& b) {
    long long n = b.size(), others = -n * c;
    int sum = 0;
    for (long long x : b) sum += x;
    others += sum;
    if (others % (n - 1) != 0) return {};
    long long total = others / (n - 1);
    vector<long long> a;
    for (long long x : b) {
        long long weight = total - (x - c);
        if (weight < 1) return {};
        a.push_back(weight);  // viz: bag
    }
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    vector<long long> b(n);
    for (auto& x : b) cin >> x;
    vector<long long> a = kitWeights(c, b);
    if (a.empty()) cout << -1;
    for (long long x : a) cout << x << ' ';
    cout << '\n';
    return 0;
}

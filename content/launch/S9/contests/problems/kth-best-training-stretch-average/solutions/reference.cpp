#include <bits/stdc++.h>
using namespace std;

// sorts a[low, high) and returns the number of pairs i < j with a[i] <= a[j]
long long ordered(vector<double>& a, vector<double>& spare, int low, int high) {
    if (high - low < 2) return 0;
    int mid = (low + high) / 2;
    long long pairs = ordered(a, spare, low, mid) + ordered(a, spare, mid, high);
    int i = low;
    for (int j = mid; j < high; j++) {
        while (i < mid && a[i] <= a[j]) i++;
        pairs += i - low;
    }
    std::merge(a.begin() + low, a.begin() + mid, a.begin() + mid, a.begin() + high, spare.begin() + low);
    std::copy(spare.begin() + low, spare.begin() + high, a.begin() + low);
    return pairs;
}

double kthAverage(int n, int L, long long k, const vector<int>& score) {
    vector<double> keys(n + 1), tree(0);
    vector<double> prefix(n + 1, 0.0), sorted(n + 1);
    vector<int> fen(n + 2);
    auto atLeast = [&](double x) {
        long long total = 0;
        for (int i = 0; i < n; i++) {
            total += score[i];
            prefix[i + 1] = total - x * (i + 1);
        }
        sorted = prefix;
        sort(sorted.begin(), sorted.end());
        fill(fen.begin(), fen.end(), 0);
        long long pairs = 0;
        for (int j = L; j <= n; j++) {
            for (int p = lower_bound(sorted.begin(), sorted.end(), prefix[j - L]) - sorted.begin() + 1; p <= n + 1; p += p & -p) fen[p]++;
            for (int p = upper_bound(sorted.begin(), sorted.end(), prefix[j]) - sorted.begin(); p > 0; p &= p - 1) pairs += fen[p];
        }
        return pairs;
    };
    double low = 0.0, high = 1001.0;
    while (high - low > 1e-7) {
        double mid = (low + high) / 2;
        long long many = atLeast(mid);
        if (many >= k) {
            low = mid;  // viz: up
        } else {
            high = mid;  // viz: down
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    long long k;
    cin >> n >> L >> k;
    vector<int> score(n);
    for (int& s : score) cin >> s;
    cout << fixed << setprecision(6) << kthAverage(n, L, k, score) << '\n';
    return 0;
}

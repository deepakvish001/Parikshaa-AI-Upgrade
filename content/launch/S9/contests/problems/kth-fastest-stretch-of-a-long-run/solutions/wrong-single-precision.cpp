#include <bits/stdc++.h>
using namespace std;

static long long countPairs(vector<double>& q) {
    int size = q.size();
    vector<double> other(size);
    long long count = 0;
    for (int width = 1; width < size; width *= 2) {
        for (int lo = 0; lo < size; lo += 2 * width) {
            int mid = min(lo + width, size), hi = min(lo + 2 * width, size);
            int i = lo, j = mid, out = lo;
            while (i < mid && j < hi) {
                if (q[i] < q[j]) {
                    other[out++] = q[i++];
                } else {
                    count += mid - i;
                    other[out++] = q[j++];
                }
            }
            while (i < mid) other[out++] = q[i++];
            while (j < hi) other[out++] = q[j++];
        }
        q.swap(other);
    }
    return count;
}

double kthPace(int n, int k, const vector<int>& d, const vector<int>& t) {
    double lo = 0, hi = 1001;
    for (int step = 0; step < 32; step++) {
        double mid = (lo + hi) / 2;
        vector<double> q(n + 1, 0);
        float running = 0;
        for (int i = 0; i < n; i++) {
            running += (float)(t[i] - mid * d[i]);
            q[i + 1] = running;
        }
        long long count = countPairs(q);
        if (count >= k) {  // viz: guess
            hi = mid;
        } else {
            lo = mid;
        }
    }
    return hi;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> d(n), t(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> t[i];
    cout << fixed << setprecision(6) << kthPace(n, k, d, t) << '\n';
    return 0;
}

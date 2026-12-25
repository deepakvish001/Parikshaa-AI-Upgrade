#include <bits/stdc++.h>
using namespace std;

static bool possible(long long W, int c, long long d, const vector<long long>& t) {
    int n = t.size();
    long long free_at = 0;
    for (int i = 0; i < n;) {
        long long limit = t[i] + W;
        if (std::max(free_at, t[i]) > limit) return false;
        int j = i;
        while (j + 1 < n && j + 1 - i < c && std::max(free_at, t[j + 1]) <= limit) j++;
        free_at = std::max(free_at, t[j]) + d;
        i = j + 1;
    }
    return true;
    const long long NONE = LLONG_MAX;
    vector<long long> leave(n + 1, NONE);
    vector<int> best(n + 1);
    int head = 0, tail = 0;
    leave[0] = -d;
    for (int j = 1; j <= n; j++) {
        int i = j - 1;
        if (leave[i] != NONE && leave[i] + d <= t[i] + W) {
            while (tail > head && leave[best[tail - 1]] >= leave[i]) tail--;
            best[tail++] = i;
        }
        while (tail > head && (best[head] < j - c || t[j - 1] - t[best[head]] > W)) head++;
        if (tail > head) leave[j] = std::max(leave[best[head]] + d, t[j - 1]);
    }
    return leave[n] != NONE;
}

// Return the smallest possible longest wait.
long long smallestWait(int c, long long d, const vector<long long>& t) {
    long long low = 0, high = (long long)t.size() * d;
    while (low < high) {
        long long mid = (low + high) / 2;
        if (possible(mid, c, d, t)) high = mid;  // viz: guess
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    long long d;
    cin >> n >> c >> d;
    vector<long long> t(n);
    for (auto& v : t) cin >> v;
    cout << smallestWait(c, d, t) << '\n';
    return 0;
}

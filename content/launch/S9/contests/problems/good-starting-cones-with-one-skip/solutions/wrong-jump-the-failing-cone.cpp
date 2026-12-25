#include <bits/stdc++.h>
using namespace std;

int goodStarts(int n, const vector<int>& a) {
    vector<long long> total(2 * n + 1, 0);
    for (int i = 0; i < 2 * n; i++) total[i + 1] = total[i] + a[i % n];
    vector<int> low(2 * n + 1, INT_MAX), stack(1, 2 * n);
    deque<int> window;
    int good = 0;
    for (int s = 2 * n - 1; s >= 0; s--) {
        int smallest = a[s % n];
        while (!stack.empty() && total[stack.back()] >= total[s]) {
            smallest = min(smallest, low[stack.back()]);
            stack.pop_back();
        }
        low[s] = smallest;
        if (!stack.empty() && stack.back() < 2 * n) smallest = a[(stack.back() - 1) % n];
        int fail = stack.empty() ? 2 * n + 1 : stack.back();
        stack.push_back(s);
        while (!window.empty() && total[window.back()] >= total[s + 1]) window.pop_back();
        window.push_back(s + 1);
        if (s < n) {
            while (window.front() > s + n) window.pop_front();
            long long lowest = total[window.front()] - total[s];
            good += fail > s + n || lowest >= smallest;  // viz: start
        }
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << goodStarts(n, a) << '\n';
    return 0;
}

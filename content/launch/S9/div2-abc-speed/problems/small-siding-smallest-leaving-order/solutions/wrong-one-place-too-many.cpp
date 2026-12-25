#include <bits/stdc++.h>
using namespace std;

// Return the smallest order.
vector<int> leavingOrder(int c, const vector<int>& a) {
    int n = a.size(), i = 0, seen = 0;
    vector<int> stack, out;
    deque<int> window;
    while ((int)out.size() < n) {
        int end = std::min(n, i + c - (int)stack.size() + 1);
        while (seen < end) {
            while (!window.empty() && a[window.back()] > a[seen]) window.pop_back();
            window.push_back(seen++);
        }
        while (!window.empty() && window.front() < i) window.pop_front();
        if (!stack.empty() && (window.empty() || stack.back() < a[window.front()])) {
            out.push_back(stack.back()); stack.pop_back();  // viz: top
        } else {
            int j = window.front();
            window.pop_front();
            for (; i < j; i++) stack.push_back(a[i]);
            out.push_back(a[j]);  // viz: line
            i = j + 1;
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    for (int v : leavingOrder(c, a)) cout << v << ' ';
    cout << '\n';
    return 0;
}

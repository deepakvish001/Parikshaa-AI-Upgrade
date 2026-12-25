#include <bits/stdc++.h>
using namespace std;

struct Test {
    long long d, p, q, c;
};

long long smallestDelay(vector<Test> tests, long long money) {
    sort(tests.begin(), tests.end(), [](const Test& a, const Test& b) { return a.d < b.d; });
    auto fits = [&](long long x) {
        priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<pair<long long, long long>>> heap;
        long long time = 0, spent = 0;
        for (auto& t : tests) {
            time += t.p;
            heap.push({t.c, t.p - t.q});
            while (time > t.d + x) {
                if (heap.empty()) return false;
                auto [c, room] = heap.top();
                heap.pop();
                long long cut = min(room, time - t.d - x);
                time -= cut;
                spent += cut * c;
                if (room > cut) heap.push({c, room - cut});
            }
            if (spent > money) return false;
        }
        return true;
    };
    long long low = 0, high = 0;
    for (auto& t : tests) high += t.p;
    while (low < high) {
        long long mid = (low + high) / 2;
        bool ok = fits(mid);
        if (ok) high = mid;  // viz: try
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long money;
    cin >> n >> money;
    vector<Test> tests(n);
    for (auto& t : tests) cin >> t.d >> t.p >> t.q >> t.c;
    cout << smallestDelay(tests, money) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

vector<int> planRound(int n, long long d) {
    if (d < n - 1 || d > (long long)n * (n - 1) / 2) return {};
    long long extra = d - (n - 1);
    vector<int> order = {1};
    int low = 2, high = n;
    bool atLeft = true;
    while (low <= high) {
        int size = high - low + 1;
        if (extra >= size - 1) {
            extra -= size - 1;
            order.push_back(atLeft ? high : low);  // viz: jump
            if (atLeft) high--;
            else low++;
            atLeft = !atLeft;
            continue;
        }
        int straight = size - (int)extra - 1;
        vector<int> tail;
        if (atLeft) {
            for (int x = low; x < low + straight; x++) tail.push_back(x);
            for (int x = high; x >= low + straight; x--) tail.push_back(x);
        } else {
            for (int x = high; x > high - straight; x--) tail.push_back(x);
            for (int x = low; x <= high - straight; x++) tail.push_back(x);
        }
        order.insert(order.end(), tail.begin(), tail.end());  // viz: tail
        break;
    }
    return order;
}

int main() {
    int n;
    long long d;
    cin >> n >> d;
    vector<int> order = planRound(n, d);
    if (order.empty()) cout << -1;
    for (int x : order) cout << x << ' ';
    cout << '\n';
    return 0;
}

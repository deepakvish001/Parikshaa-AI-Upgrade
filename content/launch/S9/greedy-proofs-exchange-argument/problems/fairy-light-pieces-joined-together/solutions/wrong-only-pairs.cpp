#include <bits/stdc++.h>
using namespace std;

// pieces are ready at a[i]; a join takes 2..k pieces and d minutes
long long earliestMinute(int k, int d, const vector<int>& a) {
    priority_queue<long long, vector<long long>, greater<long long>> heap(a.begin(), a.end());
    k = 2;
    int rest = (a.size() - 1) % (k - 1);
    int take = rest ? rest + 1 : k;
    while (heap.size() > 1) {
        long long last = 0;
        for (int i = 0; i < take; i++) last = heap.top(), heap.pop();  // viz: take
        heap.push(last + d);  // viz: join
        take = k;
    }
    return heap.top();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << earliestMinute(k, d, a) << '\n';
    return 0;
}

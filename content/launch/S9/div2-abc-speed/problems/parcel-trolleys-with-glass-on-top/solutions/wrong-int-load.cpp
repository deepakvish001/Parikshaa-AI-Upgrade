#include <bits/stdc++.h>
using namespace std;

// Parcels are loaded in order. glass[i] is '1' or '0'. Return the trolleys needed, or -1.
int trolleysNeeded(long long W, int c, const vector<long long>& weight, const string& glass) {
    int used = 0, items = 0;
    int load = 0;
    bool closed = true;
    for (size_t i = 0; i < weight.size(); i++) {
        long long w = weight[i];
        if (w > W) return -1;
        if (closed || (int)((unsigned)load + (unsigned)w) > W || items == c) {
            used++;
            load = 0;
            items = 0;
        }
        load += w;  // viz: put
        items++;
        closed = glass[i] == '1';
    }
    return used;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    long long W;
    cin >> n >> W >> c;
    vector<long long> weight(n);
    for (auto& w : weight) cin >> w;
    string glass;
    cin >> glass;
    cout << trolleysNeeded(W, c, weight, glass) << '\n';
    return 0;
}

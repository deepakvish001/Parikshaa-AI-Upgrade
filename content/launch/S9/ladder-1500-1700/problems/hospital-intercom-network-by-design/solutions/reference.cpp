#include <bits/stdc++.h>
using namespace std;

vector<pair<int, int>> buildNetwork(int n, int d, int l) {
    long long extra = l - 2, spare = n - d - 1, reach = d / 2;
    if (extra < 0 || spare < extra || spare > extra * reach) return {};
    vector<pair<int, int>> edges;
    for (int i = 1; i <= d; i++) edges.push_back({i, i + 1});
    int middle = reach + 1, room = d + 2;
    for (int branch = 0; branch < extra; branch++) {
        long long length = min(reach, spare - (extra - branch - 1));
        spare -= length;
        int last = middle;
        for (int s = 0; s < length; s++) {
            edges.push_back({last, room});  // viz: add
            last = room;
            room++;
        }
    }
    return edges;
}

int main() {
    int n, d, l;
    cin >> n >> d >> l;
    auto edges = buildNetwork(n, d, l);
    if (edges.empty()) cout << -1 << '\n';
    for (auto& e : edges) cout << e.first << ' ' << e.second << '\n';
    return 0;
}

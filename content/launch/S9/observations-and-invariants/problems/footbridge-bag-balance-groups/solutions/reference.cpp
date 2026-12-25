#include <bits/stdc++.h>
using namespace std;

// platform i has balance b[i] (b[0] is unused), bridge j joins u[j] and v[j]. Return the count.
int stuckGroups(int n, const vector<long long>& b, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> near(n + 1);
    for (size_t j = 0; j < u.size(); j++) {
        near[u[j]].push_back(v[j]);
        near[v[j]].push_back(u[j]);
    }
    vector<int> colour(n + 1, 0);
    int stuck = 0;
    for (int start = 1; start <= n; start++) {
        if (colour[start]) continue;
        colour[start] = 1;
        vector<int> todo{start};
        bool two = true;
        long long diff = 0;
        while (!todo.empty()) {
            int x = todo.back();
            todo.pop_back();
            diff += colour[x] * b[x];  // viz: take
            for (int y : near[x]) {
                if (!colour[y]) {
                    colour[y] = -colour[x];
                    todo.push_back(y);
                } else if (colour[y] == colour[x]) {
                    two = false;
                }
            }
        }
        if (two) stuck += diff != 0;
        else stuck += diff % 2 != 0;
    }
    return stuck;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> b(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> b[i];
    vector<int> u(m), v(m);
    for (int j = 0; j < m; j++) cin >> u[j] >> v[j];
    cout << stuckGroups(n, b, u, v) << '\n';
    return 0;
}

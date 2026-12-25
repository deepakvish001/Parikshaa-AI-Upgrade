#include <bits/stdc++.h>
using namespace std;

struct Rounds {
    int size;
    vector<int> lead, node;  // node: 0 nothing unused, -1 several rounds, else one round
    int find(int v) {
        while (lead[v] != v) v = lead[v] = lead[lead[v]];
        return v;
    }
    void pull(int k) {
        int a = node[2 * k], b = node[2 * k + 1];
        if (!a) node[k] = b;
        else if (!b) node[k] = a;
        else if (a < 0 || b < 0 || find(a) != find(b)) node[k] = -1;
        else node[k] = a;
    }
    int lowest(int k, int mine) {
        int label = node[k];
        if (!label || (label > 0 && find(label) == mine)) return 0;
        if (k >= size) return k - size;
        int found = lowest(2 * k, mine);
        if (!found) found = lowest(2 * k + 1, mine);
        if (!found) node[k] = mine;
        return found;
    }
};

// p[1..n] is the chart (index 0 unused). Return the new chart, also 1-indexed.
vector<int> oneRound(int n, vector<int> p) {
    Rounds r;
    r.lead.assign(n + 1, 0);
    vector<int> open_shelves(n + 1, 0), where(n + 1, 0);
    int rounds = 0;
    for (int start = 1; start <= n; start++) {
        if (r.lead[start]) continue;
        rounds++;
        for (int at = start; !r.lead[at]; at = p[at]) {
            r.lead[at] = start;
            open_shelves[start]++;
        }
    }
    for (int i = 1; i <= n; i++) where[p[i]] = i;
    r.size = 1;
    while (r.size < n + 1) r.size *= 2;
    r.node.assign(2 * r.size, 0);
    for (int v = 1; v <= n; v++) r.node[r.size + v] = r.lead[v];
    for (int k = r.size - 1; k >= 1; k--) r.pull(k);
    for (int i = 1; i <= n; i++) {
        int mine = r.find(i);
        if (rounds > 1) {
            int other = r.lowest(1, mine);
            if (other && (other < p[i] || open_shelves[mine] == 1)) {
                int j = where[other];
                p[j] = p[i];
                where[p[i]] = j;
                p[i] = other;
                int gone = r.find(other);
                r.lead[gone] = mine;
                open_shelves[mine] += open_shelves[gone];
                rounds--;
            }
        }
        open_shelves[mine]--;  // viz: fix
        int k = r.size + p[i];
        r.node[k] = 0;
        for (k /= 2; k; k /= 2) r.pull(k);
    }
    return p;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    vector<int> chart = oneRound(n, p);
    for (int i = 1; i <= n; i++) cout << chart[i] << (i == n ? '\n' : ' ');
    return 0;
}

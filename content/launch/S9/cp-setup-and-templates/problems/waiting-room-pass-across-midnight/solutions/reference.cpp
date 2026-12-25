#include <bits/stdc++.h>
using namespace std;

// each case is {b, c, d}: b and c in minutes after midnight. Return one answer per case.
vector<int> passLeft(const vector<array<int, 3>>& cases) {
    vector<int> answers;
    for (auto& one : cases) {
        int used = (one[1] - one[0] + 1440) % 1440;  // viz: check
        answers.push_back(used <= one[2] ? one[2] - used : -1);
    }
    return answers;
}

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    vector<array<int, 3>> cases(t);
    for (auto& one : cases) {
        int h1, m1, h2, m2, d;
        if (scanf("%d:%d %d:%d %d", &h1, &m1, &h2, &m2, &d) != 5) return 0;
        one = {h1 * 60 + m1, h2 * 60 + m2, d};
    }
    for (int v : passLeft(cases)) printf("%d\n", v);
    return 0;
}

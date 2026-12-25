#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long left, right, coolies, total, gap;
};
// Return the runs as a flat list l1, r1, l2, r2, ...
vector<long long> settleMarks(const vector<int>& x, const vector<int>& c) {
    vector<Block> stack;
    for (size_t i = 0; i < x.size(); i++) {
        Block b{0, 0, c[i], (long long)c[i] * x[i], 0};
        while (true) {
            long long rest = b.total - b.coolies * (b.coolies - 1) / 2;
            b.left = rest / b.coolies;
            if (rest % b.coolies < 0) b.left--;
            b.gap = rest - b.left * b.coolies;
            b.right = b.left + b.coolies - 1 + (b.gap ? 1 : 0);
            if (stack.empty() || stack.back().right < b.left - 1) break;
            b.coolies += stack.back().coolies;  // viz: merge
            b.total += stack.back().total;
            stack.pop_back();
        }
        stack.push_back(b);  // viz: push
    }
    vector<long long> out;
    auto add = [&](long long a, long long z) {
        if (!out.empty() && out.back() == a - 1) out.back() = z;
        else {
            out.push_back(a);
            out.push_back(z);
        }
    };
    for (const Block& b : stack) {
        if (b.gap) {
            add(b.left, b.right - b.gap - 1);
            add(b.right - b.gap + 1, b.right);
        } else add(b.left, b.right);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), c(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> c[i];
    vector<long long> runs = settleMarks(x, c);
    cout << runs.size() / 2 << '\n';
    for (size_t i = 0; i < runs.size(); i += 2) cout << runs[i] << ' ' << runs[i + 1] << '\n';
    return 0;
}

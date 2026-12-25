#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, K;
vector<int> WEIGHT;

// The weight of box i. At most 2k - 1 calls.
int ask(int i) {
    if (++asked > 2 * K - 1 || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return WEIGHT[i];
}

// Return the weights of the k lightest boxes in increasing order.
vector<int> lightestBoxes(int n, int k) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    heap.push({ask(1), 1});
    vector<int> taken;
    while ((int)taken.size() < k) {
        auto [weight, box] = heap.top();
        heap.pop();
        taken.push_back(weight);  // viz: take
        if ((int)taken.size() < k) {
            for (int child = 2 * box; child <= 2 * box + 1; child++) {
                if (child <= n) heap.push({ask(child), child});
            }
        }
    }
    return taken;
}

int main() {
    scanf("%d %d", &N, &K);
    WEIGHT.assign(N + 1, 0);
    for (int i = 1; i <= N; i++) scanf("%d", &WEIGHT[i]);
    for (int w : lightestBoxes(N, K)) printf("%d ", w);
    printf("\n");
    return 0;
}

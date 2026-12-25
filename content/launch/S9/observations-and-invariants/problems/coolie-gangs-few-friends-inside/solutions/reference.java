import java.io.*;
import java.util.*;

public class Main {
    // Friend pair i is (us[i], vs[i]), coolies counted from 1. Return the n gangs, each from 1 to k.
    static int[] makeGangs(int n, int k, int[] us, int[] vs) {
        int m = us.length;
        int[] head = new int[n], next = new int[2 * m], to = new int[2 * m], deg = new int[n];
        Arrays.fill(head, -1);
        for (int i = 0; i < 2 * m; i++) {
            int a = (i < m ? us[i] : vs[i - m]) - 1;
            int b = (i < m ? vs[i] : us[i - m]) - 1;
            to[i] = b;
            next[i] = head[a];
            head[a] = i;
            deg[a]++;
        }
        int[] gang = new int[n], same = deg.clone(), tally = new int[n + 1];
        int[] todo = new int[n + 2 * m + 5];
        boolean[] queued = new boolean[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            todo[top++] = i;
            queued[i] = true;
        }
        while (top > 0) {
            int v = todo[--top];
            queued[v] = false;
            if (same[v] <= deg[v] / k) continue;  // viz: check
            int size = Math.min(k, deg[v] + 1);
            Arrays.fill(tally, 0, size, 0);
            for (int e = head[v]; e >= 0; e = next[e])
                if (gang[to[e]] < size) tally[gang[to[e]]]++;
            int old = gang[v], now = 0;
            for (int g = 1; g < size; g++)
                if (tally[g] < tally[now]) now = g;
            gang[v] = now;
            same[v] = tally[now];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int u = to[e];
                if (gang[u] == old) same[u]--;
                else if (gang[u] == now) {
                    same[u]++;
                    if (same[u] > deg[u] / k && !queued[u]) {
                        todo[top++] = u;
                        queued[u] = true;
                    }
                }
            }
        }
        for (int i = 0; i < n; i++) gang[i]++;
        return gang;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] us = new int[m], vs = new int[m];
        for (int i = 0; i < m; i++) {
            us[i] = in.nextInt();
            vs[i] = in.nextInt();
        }
        int[] gang = makeGangs(n, k, us, vs);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(gang[i]).append(i + 1 < n ? " " : "\n");
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}

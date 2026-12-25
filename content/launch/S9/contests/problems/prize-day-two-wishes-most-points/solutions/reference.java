import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] parent, int u) {
        while (parent[u] != u) u = parent[u] = parent[parent[u]];
        return u;
    }
    // Athlete i has w[i] points and accepts prize a[i] or b[i] (1..m). Return the best total.
    static long bestPoints(int n, int m, int[] w, int[] a, int[] b) {
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) w[i] * 100000 + i;
        Arrays.sort(order);
        int[] parent = new int[m + 1];
        boolean[] full = new boolean[m + 1];
        for (int u = 0; u <= m; u++) parent[u] = u;
        long total = 0;
        for (int at = n - 1; at >= 0; at--) {
            int i = (int) (order[at] % 100000);
            int u = findRoot(parent, a[i]);
            int v = findRoot(parent, b[i]);
            if (u == v && !full[u]) {
                full[u] = true;
                total += w[i];  // viz: loop
            } else if (u != v && !(full[u] && full[v])) {
                parent[u] = v;
                full[v] = full[u] || full[v];
                total += w[i];  // viz: join
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] w = new int[n];
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(bestPoints(n, m, w, a, b));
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

import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // q[i] is the spare ports of junction i + 1; track j joins u[j] and v[j]. Return the fewest groups.
    static int fewestGroups(int n, long[] q, int[] u, int[] v) {
        int[] parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        for (int j = 0; j < u.length; j++) {
            int a = findRoot(parent, u[j]), b = findRoot(parent, v[j]);
            if (a != b) parent[a] = b;
        }
        long[] ports = new long[n + 1];
        for (int i = 1; i <= n; i++) ports[findRoot(parent, i)] += q[i - 1];
        int groups = 0;
        int useful = 0;
        long total = 0;
        for (int i = 1; i <= n; i++) {
            if (findRoot(parent, i) != i) continue;
            groups++;
            if (ports[i] > 0) {  // viz: group
                useful++;
                total += ports[i];
            }
        }
        long merges = Math.max(0L, Math.min(useful - 1L, total / 2));
        return groups - (int) merges;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] q = new long[n];
        for (int i = 0; i < n; i++) q[i] = in.nextLong();
        int[] u = new int[m];
        int[] v = new int[m];
        for (int j = 0; j < m; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
        }
        System.out.println(fewestGroups(n, q, u, v));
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

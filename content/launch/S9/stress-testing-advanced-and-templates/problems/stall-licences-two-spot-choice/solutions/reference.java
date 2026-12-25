import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // each vendor is {u, v, f}. Return the largest total fee.
    static long bestFees(int n, int[][] vendors) {
        Arrays.sort(vendors, (x, y) -> Integer.compare(y[2], x[2]));
        int[] parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        boolean[] cycle = new boolean[n + 1];
        long total = 0;
        for (int[] one : vendors) {
            int a = findRoot(parent, one[0]), b = findRoot(parent, one[1]);
            if (a == b) {
                if (!cycle[a]) {  // viz: same
                    cycle[a] = true;
                    total += one[2];
                }
            } else if (!(cycle[a] && cycle[b])) {  // viz: join
                parent[a] = b;
                cycle[b] |= cycle[a];
                total += one[2];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] vendors = new int[m][];
        for (int j = 0; j < m; j++) vendors[j] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        System.out.println(bestFees(n, vendors));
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

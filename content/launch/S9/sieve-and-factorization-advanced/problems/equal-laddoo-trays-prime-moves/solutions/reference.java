import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the laddoo counts. Return the fewest moves.
    static long minMoves(int n, int[] a) {
        int top = 1;
        for (int x : a) top = Math.max(top, x);
        int[] spf = new int[top + 1];
        for (int p = 2; p <= top; p++) {
            if (spf[p] != 0) continue;
            for (int m = p; m <= top; m += p) {
                if (spf[m] == 0) spf[m] = p;
            }
        }
        // howMany[p][e] is the number of trays with exponent e of prime p
        int[][] howMany = new int[top + 1][];
        for (int v : a) {
            int x = v;
            while (x > 1) {
                int p = spf[x], e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                if (howMany[p] == null) howMany[p] = new int[21];
                howMany[p][e]++;  // viz: add
            }
        }
        long moves = 0;
        for (int[] row : howMany) {
            if (row == null) continue;
            int used = 0;
            for (int e = 1; e <= 20; e++) used += row[e];
            row[0] = n - used;
            int middle = 0, seen = row[0];
            while (seen <= n / 2) seen += row[++middle];
            for (int e = 0; e <= 20; e++) moves += (long) row[e] * Math.abs(e - middle);  // viz: median
        }
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(minMoves(n, a));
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

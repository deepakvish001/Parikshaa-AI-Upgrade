import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static final int TOP = 100000;

    static long powerOf(long base, long exp) {
        long result = 1;
        for (; exp > 0; exp >>= 1, base = base * base % MOD)
            if ((exp & 1) == 1) result = result * base % MOD;
        return result;
    }

    static void multiply(long[] tree, int position, long factor) {
        int n = tree.length - 1;
        for (int i = n + 1 - position; i <= n; i += i & -i) tree[i] = tree[i] * factor % MOD;
    }

    // Return, for each order, the number of divisors of lcm(a[l..r]) modulo 1000000007.
    static int[] ringWays(int n, int[] a, int q, int[] l, int[] r) {
        int[] spf = new int[TOP + 1];
        for (int p = 2; p * p <= TOP; p++) {
            if (spf[p] != 0) continue;
            for (int m = p * p; m <= TOP; m += p) if (spf[m] == 0) spf[m] = p;
        }
        long[] drop = new long[20];
        for (int k = 1; k < 20; k++) drop[k] = k * powerOf(k + 1, MOD - 2) % MOD;
        long[] tree = new long[n + 1];
        for (int i = 0; i <= n; i++) tree[i] = 1;
        int[] head = new int[n + 1];
        int[] next = new int[q];
        for (int i = 0; i <= n; i++) head[i] = -1;
        for (int k = 0; k < q; k++) {
            next[k] = head[r[k]];
            head[r[k]] = k;
        }
        int[][] latest = new int[TOP + 1][];
        int[] answers = new int[q];
        int[] seenAt = new int[20];
        long[] factorAt = new long[20];
        for (int position = 1; position <= n; position++) {
            int rest = a[position - 1];
            long gain = 1;
            int removed = 0;
            while (rest > 1) {
                int p = spf[rest] != 0 ? spf[rest] : rest, e = 0;
                if (latest[p] == null) latest[p] = new int[18];
                while (rest % p == 0) {
                    rest /= p;
                    e++;
                    int seen = latest[p][e];
                    if (seen != 0) {
                        seenAt[removed] = seen;
                        factorAt[removed++] = drop[e];
                    }
                    latest[p][e] = position;
                }
                gain *= e + 1;
            }
            multiply(tree, position, gain);  // viz: add
            for (int i = 0; i < removed; i++) {
                multiply(tree, seenAt[i], factorAt[i]);  // viz: move
            }
            for (int index = head[position]; index >= 0; index = next[index]) {
                long result = 1;
                for (int i = n + 1 - l[index]; i > 0; i &= i - 1) result = result * tree[i] % MOD;
                answers[index] = (int) result;  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] l = new int[q], r = new int[q];
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : ringWays(n, a, q, l, r)) out.append(v).append('\n');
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

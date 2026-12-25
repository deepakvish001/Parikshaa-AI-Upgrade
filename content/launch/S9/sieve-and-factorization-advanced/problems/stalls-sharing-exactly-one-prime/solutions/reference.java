import java.io.*;
import java.util.*;

public class Main {
    static final int TOP = 100000;
    static int[] spf = new int[TOP + 1];

    // all products of different primes of value, each with weight j (j = number of primes)
    static int terms(int value, int[] d, int[] w) {
        int size = 1;
        d[0] = 1;
        w[0] = 0;
        while (value > 1) {
            int p = spf[value] != 0 ? spf[value] : value;
            while (value % p == 0) value /= p;
            for (int i = 0; i < size; i++) {
                d[size + i] = d[i] * p;
                w[size + i] = w[i] + 1;
            }
            size *= 2;
        }
        return size;
    }

    // number of entries of spots[from..to) that are smaller than bound
    static int below(int[] spots, int from, int to, int bound) {
        int low = from, high = to;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (spots[mid] < bound) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    // Return, for each visitor, the stalls in [l, r] sharing exactly one prime with x.
    static int[] countOne(int n, int[] a, int q, int[] l, int[] r, int[] x) {
        for (int p = 2; p * p <= TOP; p++) {
            if (spf[p] != 0) continue;
            for (int m = p * p; m <= TOP; m += p) if (spf[m] == 0) spf[m] = p;
        }
        int[] d = new int[64];
        int[] w = new int[64];
        int[] start = new int[TOP + 2];
        for (int i = 0; i < n; i++) {
            int size = terms(a[i], d, w);
            for (int t = 1; t < size; t++) start[d[t] + 1]++;
        }
        for (int v = 1; v <= TOP + 1; v++) start[v] += start[v - 1];
        int[] spots = new int[start[TOP + 1]];
        int[] next = start.clone();
        for (int i = 0; i < n; i++) {
            int size = terms(a[i], d, w);
            for (int t = 1; t < size; t++) spots[next[d[t]]++] = i + 1;
        }
        int[] answers = new int[q];
        for (int k = 0; k < q; k++) {
            int size = terms(x[k], d, w);
            int total = 0;
            for (int t = 1; t < size; t++) {
                int from = start[d[t]], to = start[d[t] + 1];
                int inside = below(spots, from, to, r[k] + 1) - below(spots, from, to, l[k]);
                total += (w[t] % 2 == 1 ? w[t] : -w[t]) * inside;  // viz: term
            }
            answers[k] = total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] l = new int[q], r = new int[q], x = new int[q];
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            x[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : countOne(n, a, q, l, r, x)) out.append(v).append('\n');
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

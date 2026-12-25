import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static TreeMap<Integer, Long> group(int[] values, int k) {
        TreeMap<Integer, Long> counts = new TreeMap<>();
        for (int x : values) counts.merge(common(x, k), 1L, Long::sum);
        return counts;
    }

    static long countChoices(int n, int k, int[] a, int[] b, int[] c) {
        TreeMap<Integer, Long> ca = group(a, k), cb = group(b, k), cc = group(c, k);
        HashMap<Integer, Long> multiples = new HashMap<>();
        for (int p = 1; (long) p * p <= k; p++) {
            if (k % p != 0) continue;
            for (int h : new int[] {p, k / p}) {
                long sum = 0;
                for (Map.Entry<Integer, Long> e : cc.entrySet())
                    if (e.getKey() % h == 0) sum += e.getValue();
                multiples.put(h, sum);
            }
        }
        long total = 0;
        for (Map.Entry<Integer, Long> x : ca.entrySet()) {
            for (Map.Entry<Integer, Long> y : cb.entrySet()) {
                int have = x.getKey() * common(y.getKey(), k / x.getKey());
                total += x.getValue() * y.getValue() * multiples.get(k / have);  // viz: pair
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n], b = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countChoices(n, k, a, b, c));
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

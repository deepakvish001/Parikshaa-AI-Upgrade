import java.io.*;
import java.util.*;

public class Main {
    // Return g and fill sizes (length k), or return -1 when no split exists.
    static long splitTokens(long S, int k, long M, long[] sizes) {
        long best = 0;
        for (long d = 1; d * d <= S; d++) {
            if (S % d != 0) continue;
            for (long g : new long[] {d, S / d})
                if (g > best && k <= S / g && S / g <= k * (M / g)) best = g;  // viz: try
        }
        if (best == 0) return -1;
        long base = S / best / k, extra = S / best % k;
        for (int i = 0; i < k; i++) sizes[i] = (base + (i < extra ? 1 : 0)) * best;
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long S = in.nextLong();
        int k = in.nextInt();
        long M = in.nextLong();
        long[] sizes = new long[k];
        long g = splitTokens(S, k, M, sizes);
        System.out.println(g);
        if (g != -1) {
            StringBuilder out = new StringBuilder();
            for (long x : sizes) out.append(x).append(' ');
            System.out.println(out.toString().trim());
        }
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

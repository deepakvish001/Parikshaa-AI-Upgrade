import java.io.*;
import java.util.*;

public class Main {
    // Return the weights, or null if impossible.
    static long[] kitWeights(long c, long[] b) {
        int n = b.length;
        long others = -n * c;
        for (long x : b) others += x;
        if (others % (n - 1) != 0) return null;
        long total = others / (n - 1);
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            long weight = total - (b[i] - c);
            if (weight < 1) return null;
            a[i] = weight;  // viz: bag
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        long[] a = kitWeights(c, b);
        StringBuilder out = new StringBuilder();
        if (a == null) out.append(-1);
        else for (long x : a) out.append(x).append(' ');
        System.out.println(out);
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

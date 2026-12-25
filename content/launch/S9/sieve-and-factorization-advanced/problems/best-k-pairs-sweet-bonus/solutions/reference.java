import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the k largest gcd(a[i], a[j]) over pairs i < j.
    static long topSum(int n, long k, int[] a) {
        int top = 0;
        for (int v : a) top = Math.max(top, v);
        int[] freq = new int[top + 1];
        for (int x : a) freq[x]++;
        long[] exact = new long[top + 1];
        long total = 0;
        for (int d = top; d >= 1; d--) {
            long c = 0;
            for (int m = d; m <= top; m += d) c += freq[m];
            long pairs = c * (c - 1) / 2;
            for (int m = 2 * d; m <= top; m += d) pairs -= exact[m];
            exact[d] = pairs;
            long take = Math.min(k, pairs);
            total += take * d;  // viz: take
            k -= take;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(topSum(n, k, a));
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

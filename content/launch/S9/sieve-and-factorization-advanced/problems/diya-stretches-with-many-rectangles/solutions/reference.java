import java.io.*;
import java.util.*;

public class Main {
    static int[] spf;
    static int[] power;
    static long divisors = 1;

    static void change(int x, int sign) {
        while (x > 1) {
            int p = spf[x] != 0 ? spf[x] : x, e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            int old = power[p];
            divisors = divisors / (old + 1) * (old + sign * e + 1);
            power[p] = old + sign * e;
        }
    }

    // Return the number of stretches whose product has at least k divisors.
    static long countGrand(int n, long k, int[] a) {
        int top = 0;
        for (int v : a) top = Math.max(top, v);
        spf = new int[top + 1];
        for (int p = 2; (long) p * p <= top; p++) {
            if (spf[p] != 0) continue;
            for (int m = p * p; m <= top; m += p) if (spf[m] == 0) spf[m] = p;
        }
        power = new int[top + 1];
        long total = 0;
        int left = 0;
        for (int right = 0; right < n; right++) {
            change(a[right], 1);
            while (left <= right && divisors >= k) change(a[left++], -1);
            total += left;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countGrand(n, k, a));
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

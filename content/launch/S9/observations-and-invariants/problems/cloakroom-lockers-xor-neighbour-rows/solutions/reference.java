import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the code of the i-th locker. Return the number of reachable rows modulo 1000000007.
    static long countRows(int[] a) {
        long mod = 1000000007L;
        int[] times = new int[1 << 20];
        int prefix = 0;
        long ways = 1, repeats = 1;
        for (int i = 0; i + 1 < a.length; i++) {
            prefix ^= a[i];
            int now = ++times[prefix];
            ways = ways * (i + 1) % mod;
            repeats = repeats * now % mod;  // viz: add
        }
        long result = ways, base = repeats, e = mod - 2;
        while (e > 0) {
            if ((e & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRows(a));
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

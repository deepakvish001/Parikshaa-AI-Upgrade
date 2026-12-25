import java.io.*;
import java.util.*;

public class Main {
    static long countRuns(int n, int[] a) {
        int limit = 2;
        for (int x : a) limit = Math.max(limit, x + 1);
        int[] spf = new int[limit], last = new int[limit];
        for (int p = 2; p < limit; p++)
            if (spf[p] == 0)
                for (int m = p; m < limit; m += p)
                    if (spf[m] == 0) spf[m] = p;
        Arrays.fill(last, -1);
        int start = 0;
        long total = 0;
        for (int i = 0; i < n; i++) {
            int x = a[i];
            while (x > 1) {
                int p = spf[x];
                while (x % p == 0) x /= p;
                if (last[p] >= start) start = last[p] + 1;
                last[p] = i;
            }
            total += i - start + 1;  // viz: run
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRuns(n, a));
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

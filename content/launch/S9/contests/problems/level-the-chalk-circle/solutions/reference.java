import java.io.*;
import java.util.*;

public class Main {
    static long fewestAdded(int n, long[] a) {
        long total = 0;
        for (long x : a) total += x;
        if (total % n != 0) return n - total % n;
        long goal = total / n, weighted = 0;
        for (int i = 1; i <= n; i++) {
            weighted = (weighted + i * ((a[i - 1] - goal) % n)) % n;  // viz: add
        }
        return weighted == 0 ? 0 : n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(fewestAdded(n, a));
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

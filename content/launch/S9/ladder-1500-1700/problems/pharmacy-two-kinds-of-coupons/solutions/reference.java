import java.io.*;
import java.util.*;

public class Main {
    static long smallestBill(long[] p, int k, int m, long f) {
        long[] a = p.clone();
        Arrays.sort(a);
        int n = a.length;
        int top = (int) Math.min(n, (long) k + m);
        long total = 0, saved = 0;
        for (long x : a) total += x;
        long[] change = new long[top];
        for (int i = 0; i < top; i++) {
            long x = a[n - 1 - i];
            saved += Math.min(x, f);
            change[i] = x / 2 - Math.min(x, f);  // viz: diff
        }
        Arrays.sort(change);
        int least = Math.max(0, top - k), most = Math.min(m, top);
        for (int i = 0; i < most; i++) {
            long c = change[top - 1 - i];
            if (i < least || c > 0) saved += c;
        }
        return total - saved;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        long f = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(smallestBill(p, k, m, f));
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

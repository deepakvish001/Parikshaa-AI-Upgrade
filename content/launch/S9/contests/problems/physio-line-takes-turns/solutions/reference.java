import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest sum of finishing minutes, or -1.
    static long totalFinish(int[] a, int[] b) {
        if (Math.abs(a.length - b.length) > 1) return -1;
        Arrays.sort(a);
        Arrays.sort(b);
        long sa = 0, sb = 0;
        for (int x : a) sa += x;
        for (int x : b) sb += x;
        if (b.length > a.length || (b.length == a.length && sb < sa)) {
            int[] t = a;
            a = b;
            b = t;
        }
        long clock = 0, total = 0;
        for (int i = 0; i < a.length + b.length; i++) {
            int x = i % 2 == 0 ? a[i / 2] : b[i / 2];
            clock += x;
            total += clock;  // viz: treat
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        System.out.println(totalFinish(a, b));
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

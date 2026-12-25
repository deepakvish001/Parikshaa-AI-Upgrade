import java.io.*;
import java.util.*;

public class Main {
    // Return the number of walks until the queues never decrease from left to right.
    static long countWalks(int[] a) {
        long[] totals = new long[a.length];
        long[] sizes = new long[a.length];
        int top = 0;
        for (int x : a) {
            long total = x, size = 1;
            while (top > 0 && (totals[top - 1] + sizes[top - 1] - 1) / sizes[top - 1] > total / size) {  // viz: join
                top--;
                total += totals[top];
                size += sizes[top];
            }
            totals[top] = total;  // viz: push
            sizes[top++] = size;
        }
        long walks = 0, pos = 0;
        for (int k = 0; k < top; k++) {
            long size = sizes[k], q = totals[k] / size, extra = totals[k] % size;
            walks += q * (size * (2 * pos + size + 1) / 2);
            walks += extra * (2 * (pos + size) - extra + 1) / 2;
            pos += size;
        }
        for (int i = 0; i < a.length; i++) walks -= (long) (i + 1) * a[i];
        return walks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countWalks(a));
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

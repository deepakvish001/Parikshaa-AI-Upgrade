import java.io.*;
import java.util.*;

public class Main {
    static long smallestFloat(int[] a, int[] b) {
        int n = a.length;
        long[][] order = new long[n][];
        for (int i = 0; i < n; i++)
            order[i] = b[i] >= 0 ? new long[] {0, a[i], i} : new long[] {1, -((long) a[i] + b[i]), i};
        Arrays.sort(order, (x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        long change = 0, start = 0;
        for (long[] entry : order) {
            int i = (int) entry[2];
            start = Math.max(start, a[i] - change);
            change += b[i];  // viz: house
        }
        return start;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(smallestFloat(a, b));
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

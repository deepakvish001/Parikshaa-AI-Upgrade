import java.io.*;
import java.util.*;

public class Main {
    // cracker i is at x[i] with reach r[i]. Return the smallest B.
    static long extraPowder(int m, int[] x, int[] r) {
        int n = x.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(x[a], x[b]));
        long[] gaps = new long[n];
        int size = 0;
        long reach = (long) x[order[0]] + r[order[0]];  // viz: first
        for (int k = 1; k < n; k++) {
            int i = order[k];
            if (x[i] > reach) gaps[size++] = x[i] - reach;
            reach = Math.max(reach, (long) x[i] + r[i]);  // viz: next
        }
        Arrays.sort(gaps, 0, size);
        return size >= m ? gaps[size - m] : 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] x = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(extraPowder(m, x, r));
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

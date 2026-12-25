import java.io.*;
import java.util.*;

public class Main {
    // a and b hold the wagon lengths from the wall. Return {spots, longest walk}.
    static long[] gangwaySpots(int n, int m, int[] a, int[] b) {
        int i = 0, j = 0;
        long left = a[0], right = b[0];
        long spots = 0, longest = 0, last = 0;
        while (i < n - 1 && j < m - 1) {
            if (left < right) {
                left += a[++i];  // viz: upper
            } else if (right < left) {
                right += b[++j];  // viz: lower
            } else {
                spots++;
                longest = Math.max(longest, left - last);  // viz: spot
                last = left;
                left += a[++i];
                right += b[++j];
            }
        }
        return new long[] {spots, longest};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        long[] answer = gangwaySpots(n, m, a, b);
        System.out.println(answer[0] + " " + answer[1]);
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

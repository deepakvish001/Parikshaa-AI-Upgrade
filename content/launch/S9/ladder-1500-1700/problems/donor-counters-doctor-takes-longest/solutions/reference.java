import java.io.*;
import java.util.*;

public class Main {
    // Cut t into at most k groups; a group costs its sum minus its largest value.
    static long busiestCounter(int n, int k, long[] t) {
        long sum = 0, biggest = 0;
        for (long x : t) {
            sum += x;
            biggest = Math.max(biggest, x);
        }
        long low = 0, high = sum - biggest;
        while (low < high) {
            long mid = (low + high) / 2;
            int groups = 1;
            long total = 0, top = 0;
            for (long x : t) {
                total += x;
                top = Math.max(top, x);
                if (total - top > mid) {
                    groups++;
                    total = x;
                    top = x;
                }
            }
            if (groups <= k) {  // viz: guess
                high = mid;
            } else {
                low = mid + 1;
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        System.out.println(busiestCounter(n, k, t));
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

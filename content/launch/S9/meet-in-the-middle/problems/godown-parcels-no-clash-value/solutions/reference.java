import java.io.*;
import java.util.*;

public class Main {
    // pairs[k] holds the two clashing parcels of line k. Return {value, number of sets}.
    static long[] bestTruck(int n, int[] v, int[][] pairs) {
        long[] bad = new long[n];
        for (int[] e : pairs) {
            bad[e[0] - 1] |= 1L << (e[1] - 1);
            bad[e[1] - 1] |= 1L << (e[0] - 1);
        }
        int half = n / 2;
        int rest = n - half;
        long[] best = new long[1 << rest];
        long[] ways = new long[1 << rest];
        ways[0] = 1;
        for (int i = 0; i < rest; i++) {
            int clash = (int) (bad[half + i] >> half);
            for (int mask = 0; mask < (1 << i); mask++) {
                int keep = mask & ~clash;
                long top = best[mask], number = ways[mask];
                long take = best[keep] + v[half + i];
                if (take > top) {
                    top = take;
                    number = ways[keep];
                } else if (take == top) {
                    number += ways[keep];
                }
                best[(1 << i) | mask] = top;
                ways[(1 << i) | mask] = number;
            }
            long now = best[(2 << i) - 1];  // viz: table
        }
        long answer = 0, count = 0;
        for (int used = 0; used < (1 << half); used++) {
            long total = 0;
            int free = (1 << rest) - 1;
            boolean clean = true;
            for (int i = 0; i < half; i++) {
                if ((used >> i & 1) == 0) continue;
                if ((bad[i] & used) != 0) {
                    clean = false;
                    break;
                }
                total += v[i];
                free &= ~(int) (bad[i] >> half);
            }
            if (!clean) continue;
            long whole = total + best[free];
            if (whole > answer) {
                answer = whole;
                count = ways[free];
            } else if (whole == answer) {
                count += ways[free];
            }
            long seen = answer;  // viz: join
        }
        return new long[] {answer, count};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[][] pairs = new int[m][2];
        for (int k = 0; k < m; k++) {
            pairs[k][0] = in.nextInt();
            pairs[k][1] = in.nextInt();
        }
        long[] answer = bestTruck(n, v, pairs);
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

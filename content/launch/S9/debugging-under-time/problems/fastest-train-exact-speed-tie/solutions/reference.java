import java.io.*;
import java.util.*;

public class Main {
    // Return {run number from 1, how many runs share its speed}.
    static int[] fastestTrain(int n, long[] dist, long[] secs) {
        int best = 0, same = 0;
        for (int i = 0; i < n; i++) {
            long left = dist[i] * secs[best];
            long right = dist[best] * secs[i];
            if (left > right) {  // viz: compare
                best = i;
                same = 1;
            } else if (left == right) {
                same++;
            }
        }
        return new int[] {best + 1, same};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] dist = new long[n];
        long[] secs = new long[n];
        for (int i = 0; i < n; i++) {
            dist[i] = in.nextLong();
            secs[i] = in.nextLong();
        }
        int[] answer = fastestTrain(n, dist, secs);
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

import java.io.*;
import java.util.*;

public class Main {
    // Each watch is {l, r, s, e}. Return {fewest tags, smallest delay}.
    static int[] quietStart(int[][] watches, int D) {
        int n = watches.length;
        int[] starts = new int[n];
        int[] frees = new int[n];
        for (int k = 0; k < n; k++) {
            starts[k] = watches[k][2] - watches[k][1];
            frees[k] = watches[k][3] - watches[k][0] + 1;
        }
        java.util.Arrays.sort(starts);
        java.util.Arrays.sort(frees);
        int i = 0, done = 0, best = n + 1, delay = 0;
        for (int j = -1; j < n; j++) {
            int d = j < 0 ? 0 : frees[j];
            if (d < 0 || d > D) continue;
            while (i < n && starts[i] <= d) i++;
            while (done < n && frees[done] <= d) done++;
            int tags = i - done;  // viz: try
            if (tags < best) {
                best = tags;
                delay = d;
            }
        }
        return new int[] {best, delay};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int D = in.nextInt();
        int[][] watches = new int[n][4];
        for (int[] w : watches)
            for (int k = 0; k < 4; k++) w[k] = in.nextInt();
        int[] answer = quietStart(watches, D);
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

import java.io.*;
import java.util.*;

public class Main {
    static boolean possible(long W, int c, long d, long[] t) {
        int n = t.length;
        long none = Long.MAX_VALUE;
        long[] leave = new long[n + 1];
        Arrays.fill(leave, none);
        int[] best = new int[n + 1];
        int head = 0, tail = 0;
        leave[0] = -d;
        for (int j = 1; j <= n; j++) {
            int i = j - 1;
            if (leave[i] != none && leave[i] + d <= t[i] + W) {
                while (tail > head && leave[best[tail - 1]] >= leave[i]) tail--;
                best[tail++] = i;
            }
            while (tail > head && (best[head] < j - c || t[j - 1] - t[best[head]] > W)) head++;
            if (tail > head) leave[j] = Math.max(leave[best[head]] + d, t[j - 1]);
        }
        return leave[n] != none;
    }

    // Return the smallest possible longest wait.
    static long smallestWait(int c, long d, long[] t) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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

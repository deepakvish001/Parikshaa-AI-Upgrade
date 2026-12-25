import java.io.*;
import java.util.*;

public class Main {
    static int fewestCounters(int c, int[] s, int[] e, int[] g) {
        int n = s.length;
        long[] starts = new long[n], ends = new long[n];
        for (int i = 0; i < n; i++) {
            starts[i] = (long) s[i] * 131072 + i;
            ends[i] = (long) e[i] * 131072 + i;
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int[] head = new int[n + 1], below = new int[n];
        Arrays.fill(head, -1);
        boolean[] taken = new boolean[n];
        int freed = 0, washed = 0, common = 0, counters = 0;
        for (long key : starts) {
            int i = (int) (key % 131072);
            while (freed < n && ends[freed] / 131072 <= s[i]) {
                int kind = g[(int) (ends[freed] % 131072)];
                below[freed] = head[kind];
                head[kind] = freed++;
            }
            while (washed < n && ends[washed] / 131072 + c <= s[i]) {
                if (!taken[washed]) common++;
                washed++;
            }
            int top = head[g[i]];
            if (top >= washed) {
                taken[top] = true;  // viz: own
                head[g[i]] = below[top];
            } else if (common > 0) {
                common--;  // viz: washed
            } else {
                counters++;  // viz: fresh
            }
        }
        return counters;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt();
        int[] s = new int[n], e = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
            g[i] = in.nextInt();
        }
        System.out.println(fewestCounters(c, s, e, g));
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

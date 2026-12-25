import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the height of shelf i+1. Return the shelf of each asked parcel number.
    static int[] shelfOf(int[] a, long[] asks) {
        int n = a.length, q = asks.length;
        long[] keys = new long[n];
        for (int i = 0; i < n; i++) keys[i] = ((long) a[i] << 20) | i;
        Arrays.sort(keys);
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = (int) (keys[i] & ((1 << 20) - 1));
        long[] need = new long[n];
        for (int m = 1; m < n; m++) need[m] = need[m - 1] + (long) m * (a[order[m]] - a[order[m - 1]]);  // viz: need
        int[][] jobs = new int[q][];
        for (int j = 0; j < q; j++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (need[mid] < asks[j]) lo = mid + 1;
                else hi = mid;
            }
            jobs[j] = new int[] {lo, (int) ((asks[j] - need[lo - 1] - 1) % lo), j};
        }
        Arrays.sort(jobs, (x, y) -> Integer.compare(x[0], y[0]));
        int[] tree = new int[n + 1];
        int[] answer = new int[q];
        int top = Integer.highestOneBit(n), added = 0;
        for (int[] job : jobs) {
            for (; added < job[0]; added++)
                for (int at = order[added] + 1; at <= n; at += at & -at) tree[at]++;
            int at = 0, left = job[1] + 1;
            for (int step = top; step > 0; step >>= 1)
                if (at + step <= n && tree[at + step] < left) {
                    at += step;
                    left -= tree[at];
                }
            answer[job[2]] = at + 1;  // viz: pick
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] asks = new long[q];
        for (int j = 0; j < q; j++) asks[j] = in.nextLong();
        int[] answer = shelfOf(a, asks);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) out.append(j > 0 ? " " : "").append(answer[j]);
        System.out.println(out);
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
